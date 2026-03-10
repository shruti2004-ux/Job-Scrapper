package com.jobscraper.scraper;

import com.jobscraper.model.Job;
import java.util.List;

public abstract class BaseScraper {
    public abstract List<Job> scrape(String keyword, String location);
}
