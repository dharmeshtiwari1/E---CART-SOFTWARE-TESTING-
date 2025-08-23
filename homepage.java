package pages;

import framework.utils.Waits;
import org.openqa.selenium.*;

public class HomePage {
    private final WebDriver driver; private final Waits waits;
    private final By loginLink = By.cssSelector("a[href*='login'], a[data-test='login']");
    private final By searchBox = By.name("q");
    private final By searchBtn = By.cssSelector("button[type='submit'], [data-test='search-btn']");

    public HomePage(WebDriver driver){ this.driver = driver; this.waits = new Waits(driver); }

    public LoginPage goToLogin(){
        waits.click(loginLink);
        return new LoginPage(driver);
    }

    public SearchResultsPage search(String query){
        waits.type(searchBox, query);
        driver.findElement(searchBox).submit(); // or waits.click(searchBtn);
        return new SearchResultsPage(driver);
    }
}
