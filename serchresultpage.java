package pages;

import framework.utils.Waits;
import org.openqa.selenium.*;

import java.util.List;

public class SearchResultsPage {
    private final WebDriver driver; private final Waits waits;
    private final By productCards = By.cssSelector("[data-test='product-card'], .product-card");
    private final By firstProduct = By.cssSelector("[data-test='product-card']:first-child a, .product-card a");

    public SearchResultsPage(WebDriver driver){ this.driver = driver; this.waits = new Waits(driver); }

    public int resultCount(){
        waits.visible(productCards);
        List<WebElement> items = driver.findElements(productCards);
        return items.size();
    }

    public ProductPage openFirst(){
        waits.click(firstProduct);
        return new ProductPage(driver);
    }
}
