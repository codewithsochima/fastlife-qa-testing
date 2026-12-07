const { Builder, By, until, Key } = require("selenium-webdriver");
const { expect } = require("chai");

describe("Fastlife Website Tests", function () {
    this.timeout(60000);

    let driver;

    const baseUrl = "https://tourism-app-production-639963fd.up.railway.app";

    // Automatically generate a unique demo account for each run
    const demoName = "Selenium QA Tester";
    const demoEmail = `selenium.qa.${Date.now()}@example.com`;
    const demoPassword = "SeleniumTest123!";

    beforeEach(async function () {
        driver = await new Builder().forBrowser("chrome").build();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
            driver = null;
        }
    });

    // TEST 1: Open Fastlife website
    it("should open the Fastlife website", async function () {
        await driver.get(baseUrl);

        await driver.wait(
            until.titleIs("Fastlife · Things to do in Nigeria"),
            15000
        );

        const title = await driver.getTitle();

        expect(title).to.equal("Fastlife · Things to do in Nigeria");
    });

    // TEST 2: Homepage heading
    it("should display the correct homepage heading", async function () {
        await driver.get(baseUrl);

        const heading = await driver.findElement(By.css("h1"));

        expect(await heading.getText()).to.equal(
            "Things to do in Nigeria."
        );
    });

    // TEST 3: Explore button
    it("should display an enabled Explore experiences button", async function () {
        await driver.get(baseUrl);

        const exploreButton = await driver.findElement(
            By.css("button.hero-cta--primary")
        );

        expect(await exploreButton.isDisplayed()).to.equal(true);
        expect(await exploreButton.isEnabled()).to.equal(true);
    });

    // TEST 4: Navigate to Explore
    it("should navigate to the Explore experiences page", async function () {
        await driver.get(baseUrl);

        const exploreButton = await driver.findElement(
            By.css("button.hero-cta--primary")
        );

        await exploreButton.click();

        await driver.wait(
            until.urlIs(`${baseUrl}/explore`),
            10000
        );

        expect(await driver.getCurrentUrl()).to.equal(
            `${baseUrl}/explore`
        );
    });

    // TEST 5: Explore heading
    it("should display the correct Explore page heading", async function () {
        await driver.get(`${baseUrl}/explore`);

        const heading = await driver.findElement(By.css("h1"));

        expect(await heading.getText()).to.equal(
            "Things to do in Lagos"
        );
    });

    // TEST 6: Homepage location dropdown
    it("should display Lagos as the only available homepage location", async function () {
        await driver.get(baseUrl);

        const locationDropdown = await driver.findElement(
            By.css("select")
        );

        expect(await locationDropdown.isDisplayed()).to.equal(true);

        expect(
            await locationDropdown.getAttribute("value")
        ).to.equal("lagos");

        const options = await locationDropdown.findElements(
            By.css("option")
        );

        expect(options.length).to.equal(1);
    });

    // TEST 7: Select Lagos
    it("should allow the user to select Lagos from the homepage location dropdown", async function () {
        await driver.get(baseUrl);

        const locationDropdown = await driver.findElement(
            By.css("select")
        );

        await locationDropdown.findElement(
            By.css("option[value='lagos']")
        ).click();

        const selectedOption = await locationDropdown.findElement(
            By.css("option:checked")
        );

        expect(
            await selectedOption.getAttribute("value")
        ).to.equal("lagos");
    });

    // TEST 8: Things to do navigation
    it("should display the Things to do navigation link", async function () {
        await driver.get(baseUrl);

        const thingsToDoLink = await driver.findElement(
            By.css('a[href="/explore"]')
        );

        expect(await thingsToDoLink.isDisplayed()).to.equal(true);
        expect(await thingsToDoLink.getText()).to.equal("Things to do");
    });

    // TEST 9: Trips navigation button
    it("should display the Trips navigation button", async function () {
        await driver.get(baseUrl);

        const tripsButton = await driver.findElement(
            By.id("trips-menu-toggle")
        );

        expect(await tripsButton.isDisplayed()).to.equal(true);
        expect(await tripsButton.getText()).to.include("Trips");
    });

    // TEST 10: Trips dropdown
    it("should open the Trips dropdown and display all four menu options", async function () {
        await driver.get(baseUrl);

        const tripsButton = await driver.findElement(
            By.id("trips-menu-toggle")
        );

        const menu = await driver.findElement(
            By.id("trips-menu")
        );

        if (await tripsButton.getAttribute("aria-expanded") === "true") {
            await tripsButton.click();
        }

        await tripsButton.click();

        await driver.wait(
            until.elementIsVisible(menu),
            5000
        );

        expect(
            await tripsButton.getAttribute("aria-expanded")
        ).to.equal("true");

        const menuLinks = await menu.findElements(
            By.css("li a")
        );

        expect(menuLinks.length).to.equal(4);

        const menuTexts = [];

        for (const link of menuLinks) {
            menuTexts.push(
                await link.findElement(By.css("strong")).getText()
            );
        }

        expect(menuTexts).to.deep.equal([
            "Ready-made trips",
            "Plan your trip",
            "My plans",
            "My bookings"
        ]);
    });

    // TEST 11: Ready-made trips
    it("should navigate to the Ready-made trips page", async function () {
        await driver.get(baseUrl);

        const tripsButton = await driver.findElement(
            By.id("trips-menu-toggle")
        );

        await tripsButton.click();

        const readyMadeTripsLink = await driver.findElement(
            By.css('#trips-menu a[href="/packages"]')
        );

        await readyMadeTripsLink.click();

        await driver.wait(
            until.urlContains("/packages"),
            10000
        );

        expect(await driver.getCurrentUrl()).to.include("/packages");
    });

    // TEST 12: Plan your trip authentication
    it("should redirect unauthenticated users to sign in when selecting Plan your trip", async function () {
        await driver.get(baseUrl);

        const tripsButton = await driver.findElement(
            By.id("trips-menu-toggle")
        );

        if (await tripsButton.getAttribute("aria-expanded") === "false") {
            await tripsButton.click();
        }

        const planYourTripLink = await driver.findElement(
            By.css('#trips-menu a[href="/plan/new"]')
        );

        await planYourTripLink.click();

        await driver.wait(
            until.urlContains("/account"),
            10000
        );

        expect(await driver.getCurrentUrl()).to.include("/account");
    });

    // TEST 13: My plans authentication
    it("should redirect unauthenticated users to sign in when selecting My plans", async function () {
        await driver.get(baseUrl);

        const tripsButton = await driver.findElement(
            By.id("trips-menu-toggle")
        );

        if (await tripsButton.getAttribute("aria-expanded") === "false") {
            await tripsButton.click();
        }

        const myPlansLink = await driver.findElement(
            By.css('#trips-menu a[href="/trips"]')
        );

        await myPlansLink.click();

        await driver.wait(
            until.urlContains("/account"),
            10000
        );

        expect(await driver.getCurrentUrl()).to.include("/account");
    });

    // TEST 14: My bookings authentication
    it("should redirect unauthenticated users to sign in when selecting My bookings", async function () {
        await driver.get(baseUrl);

        const tripsButton = await driver.findElement(
            By.id("trips-menu-toggle")
        );

        if (await tripsButton.getAttribute("aria-expanded") === "false") {
            await tripsButton.click();
        }

        const myBookingsLink = await driver.findElement(
            By.css('#trips-menu a[href="/bookings"]')
        );

        await myBookingsLink.click();

        await driver.wait(
            until.urlContains("/account"),
            10000
        );

        expect(await driver.getCurrentUrl()).to.include("/account");
    });

    // TEST 15: Partner navigation
    it("should navigate to the Partner page", async function () {
        await driver.get(baseUrl);

        const partnerLink = await driver.wait(
            until.elementLocated(By.css('a[href="/partner"]')),
            10000
        );

        await driver.wait(
            until.elementIsVisible(partnerLink),
            5000
        );

        expect(await partnerLink.getText()).to.equal("Partner with us");

        await partnerLink.click();

        await driver.wait(
            until.urlContains("/partner"),
            10000
        );

        expect(await driver.getCurrentUrl()).to.include("/partner");
    });

    // TEST 16
    it("should display the correct Partner page heading", async function () {
        await driver.get(`${baseUrl}/partner`);

        const heading = await driver.wait(
            until.elementLocated(By.css("h1")),
            10000
        );

        expect(await heading.getText()).to.equal(
            "Sell your activities and trips on Fastlife"
        );
    });

    // TEST 17
    it("should display the partner introduction", async function () {
        await driver.get(`${baseUrl}/partner`);

        const intro = await driver.findElement(
            By.xpath("//*[contains(text(),'Tours, boat rides, venues, events')]")
        );

        expect(await intro.isDisplayed()).to.equal(true);
    });

    // TEST 18
    it("should display all four steps under How it works", async function () {
        await driver.get(`${baseUrl}/partner`);

        const steps = await driver.findElements(
            By.css("h3")
        );

        expect(steps.length).to.be.at.least(4);

        const stepTexts = await Promise.all(
            steps.map(step => step.getText())
        );

        expect(stepTexts.join(" ")).to.include("Create an account and apply");
        expect(stepTexts.join(" ")).to.include("We verify your business");
        expect(stepTexts.join(" ")).to.include("Add your listings");
        expect(stepTexts.join(" ")).to.include("Go live and get bookings");
    });

    // TEST 19
    it("should display the Apply to become a partner link", async function () {
        await driver.get(`${baseUrl}/partner`);
        const applyLink = await driver.findElement(
            By.xpath("//a[contains(.,'Apply to become a partner')]")
        );

        expect(await applyLink.isDisplayed()).to.equal(true);
    });

    // TEST 20
    it("should display the Partner sign in link", async function () {
        await driver.get(`${baseUrl}/partner`);
        const signInLink = await driver.findElement(
            By.xpath("//a[contains(.,'Partner sign in')]")
        );

        expect(await signInLink.isDisplayed()).to.equal(true);
    });

    // TEST 21
    it("should navigate to partner account creation", async function () {
        await driver.get(`${baseUrl}/partner`);

        const applyLink = await driver.findElement(
            By.xpath("//a[contains(.,'Apply to become a partner')]")
        );

        await applyLink.click();

        await driver.wait(
            until.urlContains("/account"),
            10000
        );

        expect(await driver.getCurrentUrl()).to.include("/account");
    });

    // TEST 22
    it("should include the partner destination in the signup URL", async function () {
        await driver.get(`${baseUrl}/account?next=%2Fpartner&mode=signup`);

        const currentUrl = new URL(await driver.getCurrentUrl());

        expect(currentUrl.searchParams.get("next")).to.equal("/partner");
    });

    // TEST 23
    it("should open the Create your partner account heading", async function () {
        await driver.get(`${baseUrl}/account?next=%2Fpartner&mode=signup`);

        const heading = await driver.wait(
            until.elementLocated(
                By.xpath("//h1[contains(.,'Create your partner account')]")
            ),
            10000
        );

        expect(await heading.isDisplayed()).to.equal(true);
    });

    // TEST 24
    it("should display the Display name, Email and Password fields", async function () {
        await driver.get(`${baseUrl}/account?next=%2Fpartner&mode=signup`);

        await driver.wait(
            until.elementLocated(
                By.xpath("//h1[contains(.,'Create your partner account')]")
            ),
            15000
        );

        const displayName = await driver.wait(
            until.elementLocated(By.css('input[autocomplete="name"]')),
            15000
        );

        const email = await driver.wait(
            until.elementLocated(By.css('input[autocomplete="email"]')),
            15000
        );

        const password = await driver.wait(
            until.elementLocated(By.css('input[autocomplete="new-password"]')),
            15000
        );

        expect(await displayName.isDisplayed()).to.equal(true);
        expect(await email.isDisplayed()).to.equal(true);
        expect(await password.isDisplayed()).to.equal(true);
    });

    // TEST 25
    it("should display the Create account and continue button", async function () {
        await driver.get(`${baseUrl}/account?next=%2Fpartner&mode=signup`);

        const submitButton = await driver.wait(
            until.elementLocated(
                By.xpath("//button[contains(.,'Create account')]")
            ),
            15000
        );

        await driver.wait(
            until.elementIsVisible(submitButton),
            10000
        );

        expect(await submitButton.isDisplayed()).to.equal(true);
        expect(await submitButton.isEnabled()).to.equal(true);
    });
});
