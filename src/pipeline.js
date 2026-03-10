const { ApifyClient } = require('apify-client');

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

async function runPipeline() {
    console.log('Starting B2B Lead Generation Pipeline...');

    // Run contact-info-scraper
    console.log('Running contact-info-scraper...');
    const contact_info_scraper_run = await client.actor('junipr/contact-info-scraper').call({});
    const contact_info_scraper_data = await client.dataset(contact_info_scraper_run.defaultDatasetId).listItems();
    console.log(`contact-info-scraper returned ${contact_info_scraper_data.items.length} results`);

    // Run b2b-lead-scraper
    console.log('Running b2b-lead-scraper...');
    const b2b_lead_scraper_run = await client.actor('junipr/b2b-lead-scraper').call({});
    const b2b_lead_scraper_data = await client.dataset(b2b_lead_scraper_run.defaultDatasetId).listItems();
    console.log(`b2b-lead-scraper returned ${b2b_lead_scraper_data.items.length} results`);

    // Run website-tech-stack-detector
    console.log('Running website-tech-stack-detector...');
    const website_tech_stack_detector_run = await client.actor('junipr/website-tech-stack-detector').call({});
    const website_tech_stack_detector_data = await client.dataset(website_tech_stack_detector_run.defaultDatasetId).listItems();
    console.log(`website-tech-stack-detector returned ${website_tech_stack_detector_data.items.length} results`);

    console.log('Pipeline complete.');
}

runPipeline().catch(console.error);
