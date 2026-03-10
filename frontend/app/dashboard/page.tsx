'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import api from '@/lib/api'
import toast from 'react-hot-toast'
import { Search, ExternalLink, Bookmark, BookmarkCheck } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Job {
  id: number
  title: string
  company: string
  location: string
  platform: string
  jobLink: string
  scrapedAt: string
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(false)
  const [scraping, setScraping] = useState(false)
  const [bookmarkedJobs, setBookmarkedJobs] = useState<number[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    fetchJobs()
    fetchBookmarks()
  }, [page])

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const response = await api.get('/api/jobs', {
        params: { page: page - 1, size: 20 }
      })
      setJobs(response.data.content || response.data)
      if (response.data.totalPages) {
        setTotalPages(response.data.totalPages)
      }
    } catch (error) {
      toast.error('Failed to fetch jobs')
    } finally {
      setLoading(false)
    }
  }

  const fetchBookmarks = async () => {
    try {
      const response = await api.get('/api/bookmarks')
      setBookmarkedJobs(response.data.map((b: any) => b.job.id))
    } catch (error) {
      // Silent fail
    }
  }

  const handleScrape = async () => {
    if (!keyword.trim()) {
      toast.error('Please enter a job keyword')
      return
    }
    
    setScraping(true)
    try {
      const response = await api.post('/api/scraper/scrape', {
        keyword,
        location: location || null,
        platforms: ['linkedin', 'naukri', 'internshala', 'unstop']
      })
      toast.success(`Found ${response.data.length} jobs!`)
      setJobs(response.data)
      setPage(1)
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Scraping failed')
    } finally {
      setScraping(false)
    }
  }

  const handleApply = async (job: Job) => {
    try {
      await api.post('/api/applications', {
        jobId: job.id,
        status: 'Applied'
      })
      window.open(job.jobLink, '_blank')
      toast.success('Application recorded!')
      fetchJobs()
    } catch (error: any) {
      if (error.response?.status === 400) {
        toast.error('You have already applied to this job')
      } else {
        toast.error('Failed to record application')
      }
    }
  }

  const handleBookmark = async (jobId: number) => {
    try {
      if (bookmarkedJobs.includes(jobId)) {
        await api.delete(`/api/bookmarks/job/${jobId}`)
        setBookmarkedJobs(bookmarkedJobs.filter(id => id !== jobId))
        toast.success('Bookmark removed')
      } else {
        await api.post('/api/bookmarks', { jobId: jobId })
        setBookmarkedJobs([...bookmarkedJobs, jobId])
        toast.success('Job bookmarked')
      }
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to bookmark')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Job Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Scrape, bookmark and track opportunities across multiple platforms.
            </p>
          </div>
        </div>
        
        {/* Search Section */}
        <div className="bg-card/80 border border-border/60 p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Search Jobs</h2>
          <div className="flex gap-4">
            <Input
              placeholder="Job keyword (e.g., Software Engineer)"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="flex-1"
            />
            <Input
              placeholder="Location (optional)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleScrape} disabled={scraping}>
              <Search className="h-4 w-4 mr-2" />
              {scraping ? 'Scraping...' : 'Scrape Jobs'}
            </Button>
          </div>
        </div>

        {/* Jobs List */}
        <div className="space-y-4">
          {loading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="bg-card/80 border border-border/60 rounded-xl p-6 shadow-sm animate-pulse"
                >
                  <div className="h-5 w-1/3 bg-muted rounded mb-3" />
                  <div className="h-4 w-1/4 bg-muted rounded mb-2" />
                  <div className="h-4 w-1/5 bg-muted rounded mb-2" />
                  <div className="h-3 w-1/6 bg-muted rounded" />
                </div>
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No jobs found. Try scraping for jobs!
            </div>
          ) : (
            jobs.map((job) => (
              <div
                key={job.id}
                className="bg-card/80 border border-border/60 p-6 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
                    <p className="text-muted-foreground mb-1">
                      <strong>Company:</strong> {job.company}
                    </p>
                    <p className="text-muted-foreground mb-1">
                      <strong>Location:</strong> {job.location || 'Not specified'}
                    </p>
                    <p className="text-muted-foreground mb-1">
                      <strong>Platform:</strong> {job.platform}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Scraped: {formatDate(job.scrapedAt)}
                    </p>
                  </div>
                  
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full"
                      onClick={() => handleBookmark(job.id)}
                    >
                      {bookmarkedJobs.includes(job.id) ? (
                        <BookmarkCheck className="h-4 w-4 text-primary" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </Button>
                    <Button className="rounded-full" onClick={() => handleApply(job)}>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Apply
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            <Button
              variant="outline"
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <span className="flex items-center px-4">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
