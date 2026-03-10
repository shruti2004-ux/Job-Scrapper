'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import api from '@/lib/api'
import toast from 'react-hot-toast'
import { formatDate } from '@/lib/utils'
import { ExternalLink, Trash2 } from 'lucide-react'

interface Application {
  id: number
  job: {
    id: number
    title: string
    company: string
    location: string
    platform: string
    jobLink: string
  }
  status: string
  appliedAt: string
  notes: string | null
}

export default function ApplicationsPage() {
  const { user } = useAuth()
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = async () => {
    setLoading(true)
    try {
      const response = await api.get('/api/applications')
      setApplications(response.data)
    } catch (error) {
      toast.error('Failed to fetch applications')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this application?')) return
    
    try {
      await api.delete(`/api/applications/${id}`)
      toast.success('Application deleted')
      fetchApplications()
    } catch (error) {
      toast.error('Failed to delete application')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'applied':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'interview':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'accepted':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Application History</h1>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No applications yet. Start applying to jobs from the dashboard!
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app.id} className="bg-card p-6 rounded-lg shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold">{app.job.title}</h3>
                      <span className={`px-2 py-1 rounded text-sm font-medium ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground mb-1">
                      <strong>Company:</strong> {app.job.company}
                    </p>
                    <p className="text-muted-foreground mb-1">
                      <strong>Location:</strong> {app.job.location || 'Not specified'}
                    </p>
                    <p className="text-muted-foreground mb-1">
                      <strong>Platform:</strong> {app.job.platform}
                    </p>
                    <p className="text-sm text-muted-foreground mb-2">
                      Applied: {formatDate(app.appliedAt)}
                    </p>
                    {app.notes && (
                      <p className="text-sm text-muted-foreground">
                        <strong>Notes:</strong> {app.notes}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="outline"
                      onClick={() => window.open(app.job.jobLink, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Job
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(app.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
