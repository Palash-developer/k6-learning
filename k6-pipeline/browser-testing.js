import http from 'k6/http';
import exec from 'k6/execution';
import { browser } from 'k6/browser';
import { sleep, check, fail } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

export const options = {
    scenarios: {
        ui: {
            executor: 'shared-iterations',
            vus: 1,
            iterations: 1,
            options: {
                browser: {
                    type: 'chromium',
                },
            },
        },
    },
    thresholds: {
        'browser_web_vital_lcp': ['p(90) < 1000'],
        'browser_web_vital_inp{url:https://quickpizza.grafana.com}': ['p(90) < 100'],
    },
};

export function setup() {
    const res = http.get(BASE_URL);
    if (!res || res.status !== 200) {
        exec.test.abort(`Got unexpected status code ${res.status} when trying to setup. Exiting.`);
    }
}

export default async function () {
    let checkData;
    const page = await browser.newPage();

    try {
        await page.goto(BASE_URL, { waitUntil: ['networkidle'] });

        checkData = await page.locator('h1').textContent();

        check(page, {
            'header is correct': () =>
                checkData?.includes('break out of your pizza routine'),
        }, { page: 'homepage' });



        await page.locator('//button[. = "Pizza, Please!"]').click();
        await page.waitForSelector('div#recommendations');

        await page.screenshot({ path: 'screenshot.png' });

        checkData = await page.locator('div#recommendations').textContent();
        check(page, {
            'recommendation is not empty': () => checkData?.trim().length > 0,
        }, { page: 'recommendations' });
    } catch (error) {
        await page.screenshot({ path: 'error.png' });
        console.error(`Error encountered: ${error}`);
        fail(`Browser iteration failed: ${error.message}`);
    } finally {
        await page.close();
    }

    sleep(1);
}

export function teardown() {
    console.log('Test run completed.');
}
