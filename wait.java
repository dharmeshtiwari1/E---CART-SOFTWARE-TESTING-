package framework.utils;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.*;

import java.time.Duration;

public class Waits {
    private final WebDriver driver;
    private final WebDriverWait wait;
    public Waits(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }
    public WebElement visible(By locator){ return wait.until(ExpectedConditions.visibilityOfElementLocated(locator)); }
    public void click(By locator){ visible(locator).click(); }
    public void type(By locator, String text){ WebElement e = visible(locator); e.clear(); e.sendKeys(text); }
}
