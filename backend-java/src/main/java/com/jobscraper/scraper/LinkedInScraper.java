package com.jobscraper.scraper;

import com.jobscraper.model.Job;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class LinkedInScraper extends BaseScraper {
    
    @Override
    public List<Job> scrape(String keyword, String location) {
        List<Job> jobs = new ArrayList<>();
        try {
            String url = "https://www.linkedin.com/jobs/search?keywords=" + 
                        keyword.replace(" ", "+") + 
                        (location != null ? "&location=" + location.replace(" ", "+") : "");
            
            Document doc = Jsoup.connect(url)
                .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                .timeout(10000)
                .get();
            
            Elements jobCards = doc.select("div.base-card");
            
            for (Element card : jobCards) {
                try {
                    Element titleElem = card.selectFirst("h3.base-search-card__title");
                    Element companyElem = card.selectFirst("h4.base-search-card__subtitle");
                    Element locationElem = card.selectFirst("span.job-search-card__location");
                    Element linkElem = card.selectFirst("a.base-card__full-link");
                    
                    if (titleElem != null && companyElem != null && linkElem != null) {
                        Job job = new Job();
                        job.setTitle(titleElem.text().trim());
                        job.setCompany(companyElem.text().trim());
                        job.setLocation(locationElem != null ? locationElem.text().trim() : location);
                        job.setPlatform("LinkedIn");
                        job.setJobLink(linkElem.attr("href"));
                        job.setKeyword(keyword);
                        job.setSearchLocation(location);
                        jobs.add(job);
                    }
                } catch (Exception e) {
                    continue;
                }
            }
            
            Thread.sleep(1000); // Rate limiting
            
        } catch (Exception e) {
            System.err.println("LinkedIn scraping error: " + e.getMessage());
        }
        
        return jobs;
    }
}
