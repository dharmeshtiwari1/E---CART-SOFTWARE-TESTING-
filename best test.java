package framework.core;

import org.openqa.selenium.WebDriver;
import org.testng.annotations.*;

public class BaseTest {
    protected WebDriver driver;
    @Parameters({"browser", "baseUrl"})
    @BeforeMethod(alwaysRun = true)
    public void setUp(@Optional("chrome") String browser, @Optional("https://your-ecommerce-site.com") String baseUrl) {
        DriverFactory.initDriver(browser);
        driver = DriverFactory.getDriver();
        driver.get(System.getProperty("baseUrl", baseUrl));
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        DriverFactory.quitDriver();
    }
}
