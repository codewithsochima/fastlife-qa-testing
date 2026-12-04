
const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");

describe("Fastlife Website Tests", function () {
    this.timeout(30000);

    let driver;

    before(async function () {
        driver = await new Builder().forBrowser("chrome").build();
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it("should open the Fastlife website", async function () {
        await driver.get("https://tourism-app-production-639963fd.up.railway.app/");

        await driver.wait(
            until.titleIs("Fastlife · Things to do in Nigeria"),
            15000
        );

        const title = await driver.getTitle();

        expect(title).to.equal("Fastlife · Things to do in Nigeria");
    });

    it("should display the correct homepage heading", async function () {
        const heading = await driver.findElement(By.css("h1"));

        const headingText = await heading.getText();

        expect(headingText).to.equal("Things to do in Nigeria.");
    });


    it("should display an enabled Explore experiences button", async function () {
        const exploreButton = await driver.findElement(
            By.css("button.hero-cta--primary")
        );

        expect(await exploreButton.isDisplayed()).to.equal(true);

        expect(await exploreButton.isEnabled()).to.equal(true);
    });


    it("should navigate to the Explore experiences page", async function () {
        const exploreButton = await driver.findElement(
            By.css("button.hero-cta--primary")
        );

        await exploreButton.click();

        await driver.wait(
            until.urlIs("https://tourism-app-production-639963fd.up.railway.app/explore"),
            10000
        );

        const currentUrl = await driver.getCurrentUrl();

        expect(currentUrl).to.equal(
            "https://tourism-app-production-639963fd.up.railway.app/explore"
        );
    });


    it("should display the correct Explore page heading", async function () {
        const heading = await driver.findElement(By.css("h1"));

        const headingText = await heading.getText();

        expect(headingText).to.equal("Things to do in Lagos");
    });


    it("should display Lagos as the only available location", async function () {
        const locationDropdown = await driver.findElement(By.css("select"));

        expect(await locationDropdown.isDisplayed()).to.equal(true);

        const selectedLocation = await locationDropdown.getAttribute("value");

        expect(selectedLocation).to.equal("lagos");

        const options = await locationDropdown.findElements(By.css("option"));

        expect(options.length).to.equal(1);
    });


});
