'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import api from '@/lib/api'
import toast from 'react-hot-toast'
import { formatDate } from '@/lib/utils'
import { ExternalLink, Trash2, BookmarkCheck } from 'lucide-react'

interface Bookmark {
  id: number
  job: {
    id: number
    title: string
    company: string
    location: string
    platform: string
    jobLink: string
    scrapedAt: string
  }
  createdAt: string
}

export default function BookmarksPage() {
  const { user } = useAuth()
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBookmarks()
  }, [])

  const fetchBookmarks = async () => {
    setLoading(true)
    try {
      const response = await api.get('/api/bookmarks')
      setBookmarks(response.data)
    } catch (error) {
      toast.error('Failed to fetch bookmarks')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/api/bookmarks/${id}`)
      toast.success('Bookmark removed')
      fetchBookmarks()
    } catch (error) {
      toast.error('Failed to remove bookmark')
    }
  }

  const handleApply = async (jobId: number, jobLink: string) => {
    try {
      await api.post('/api/applications', {
        jobId: jobId,
        status: 'Applied'
      })
      window.open(jobLink, '_blank')
      toast.success('Application recorded!')
    } catch (error: any) {
      if (error.response?.status === 400) {
        toast.error('You have already applied to this job')
      } else {
        toast.error('Failed to record application')
      }
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
          <BookmarkCheck className="h-8 w-8" />
          <h1 className="text-3xl font-bold">Bookmarked Jobs</h1>
        </div>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          </div>
        ) : bookmarks.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No bookmarked jobs yet. Bookmark jobs from the dashboard!
          </div>
        ) : (
          <div className="space-y-4">
            {bookmarks.map((bookmark) => (
              <div key={bookmark.id} className="bg-card p-6 rounded-lg shadow">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{bookmark.job.title}</h3>
                    <p className="text-muted-foreground mb-1">
                      <strong>Company:</strong> {bookmark.job.company}
                    </p>
                    <p className="text-muted-foreground mb-1">
                      <strong>Location:</strong> {bookmark.job.location || 'Not specified'}
                    </p>
                    <p className="text-muted-foreground mb-1">
                      <strong>Platform:</strong> {bookmark.job.platform}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Bookmarked: {formatDate(bookmark.createdAt)}
                    </p>
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Button
                      onClick={() => handleApply(bookmark.job.id, bookmark.job.jobLink)}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Apply
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(bookmark.id)}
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
