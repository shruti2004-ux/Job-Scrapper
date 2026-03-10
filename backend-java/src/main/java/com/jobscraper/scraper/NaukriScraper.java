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
public class NaukriScraper extends BaseScraper {
    
    @Override
    public List<Job> scrape(String keyword, String location) {
        List<Job> jobs = new ArrayList<>();
        try {
            String url = "https://www.naukri.com/jobapi/v3/search?noOfResults=20&urlType=search_by_keyword&searchType=adv&keyword=" +
                        keyword.replace(" ", "+") +
                        (location != null ? "&location=" + location.replace(" ", "+") : "");
            
            Document doc = Jsoup.connect(url)
                .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                .header("appid", "109")
                .header("systemid", "109")
                .timeout(10000)
                .get();
            
            // Parse JSON response if available, otherwise parse HTML
            String text = doc.text();
            // Simplified parsing - in production, parse JSON properly
            Elements jobElements = doc.select("div[data-job-id]");
            
            for (Element element : jobElements) {
                try {
                    Job job = new Job();
                    job.setTitle(element.selectFirst("a.title") != null ? 
                               element.selectFirst("a.title").text() : "N/A");
                    job.setCompany(element.selectFirst("a.subTitle") != null ? 
                                  element.selectFirst("a.subTitle").text() : "N/A");
                    job.setLocation(location != null ? location : "Not specified");
                    job.setPlatform("Naukri");
                    job.setJobLink(element.selectFirst("a") != null ? 
                                  element.selectFirst("a").attr("href") : "");
                    job.setKeyword(keyword);
                    job.setSearchLocation(location);
                    jobs.add(job);
                } catch (Exception e) {
                    continue;
                }
            }
            
            Thread.sleep(1000);
            
        } catch (Exception e) {
            System.err.println("Naukri scraping error: " + e.getMessage());
        }
        
        return jobs;
    }
}
