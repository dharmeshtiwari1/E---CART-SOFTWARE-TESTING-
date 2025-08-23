package pages;

import framework.utils.Waits;
import org.openqa.selenium.*;

public class ProductPage {
    private final WebDriver driver; private final Waits waits;
    private final By title = By.cssSelector("[data-test='product-title'], h1.product-title");
    private final By addToCart = By.cssSelector("[data-test='add-to-cart'], button.add-to-cart");

    public ProductPage(WebDriver driver){ this.driver = driver; this.waits = new Waits(driver); }

    public String getTitle(){ return waits.visible(title).getText(); }

    public CartPage addToCart(){
        waits.click(addToCart);
        return new CartPage(driver);
    }
}
