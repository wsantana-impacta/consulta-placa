import fetch from 'node-fetch';
import * as cheerio from 'cheerio';

async function getVehicleInfo(plate) {
    try {
        const response = await fetch(`https://placasbrasil.com/placa/${plate}`, {
            headers: {
                "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
                "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
            }
        });

        const html = await response.text();
        const $ = cheerio.load(html);
        
        const vehicleInfo = {};
        
        // Parse each card-detail div
        $('.card-detail').each((i, element) => {
            const label = $(element).find('strong').text().replace(':', '').trim();
            let value = $(element).find('span').text().trim();
            
            // Skip locked/hidden values
            if (value.includes('Desbloquear')) {
                value = null;
            }
            
            // Convert label to camelCase key
            const key = label
                .toLowerCase()
                .replace(/[^\w\s]/g, '')
                .replace(/\s+(.)/g, (match, group) => group.toUpperCase());
            
            vehicleInfo[key] = value;
        });

        return vehicleInfo;
    } catch (error) {
        console.error('Error fetching vehicle info:', error);
        throw error;
    }
}

// Example usage
// getVehicleInfo('BTA2D24').then(console.log).catch(console.error);

export { getVehicleInfo }; 