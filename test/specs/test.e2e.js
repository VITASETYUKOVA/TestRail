describe('Work.ua interactive tests', () => {

    it('should open homepage and check main heading', async () => {
        await browser.url('https://www.work.ua/');

        const heading = await $('h1');
        await heading.waitForDisplayed({ timeout: 5000 });
        await expect(heading).toBeDisplayed();

    });

    it('should check search input and search for "QA"', async () => {
        const searchInput = await $('#search');
        await searchInput.waitForDisplayed({ timeout: 5000 });
        await searchInput.setValue('QA');


        const searchButton = await $('#sm-but');
        await searchButton.waitForDisplayed({ timeout: 5000 });
        await searchButton.click();

    });

    it('should open first job from search results', async () => {
        const firstJob = await $('.card-hover a');
        await firstJob.waitForDisplayed({ timeout: 5000 });
        await firstJob.click();


        const jobTitle = await $('h1');
        await jobTitle.waitForDisplayed({ timeout: 5000 });
        console.log(await jobTitle.getText());
    });

    it('should check footer link "Про проект" and click', async () => {
        await browser.url('https://www.work.ua/');
        const footerLink = await $('footer a[href*="about"]');
        await footerLink.waitForDisplayed({ timeout: 5000 });
        await footerLink.click();

        const aboutHeading = await $('h1');
        await aboutHeading.waitForDisplayed({ timeout: 5000 });
        console.log(await aboutHeading.getText());
    });

    it('should check search results contain at least one vacancy', async () => {
        await browser.url('https://www.work.ua/');
        const searchInput = await $('#search');
        await searchInput.waitForDisplayed({ timeout: 5000 });
        await searchInput.setValue('Frontend');

        const searchButton = await $('#sm-but');
        await searchButton.waitForDisplayed({ timeout: 5000 });
        await searchButton.click();

        const results = await $$('.card-hover');
        await expect(results.length).toBeGreaterThan(0);

    });

});