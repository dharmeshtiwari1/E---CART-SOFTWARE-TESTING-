package pages;

import framework.utils.Waits;
import org.openqa.selenium.*;

public class CartPage {
    private final WebDriver driver; private final Waits waits;
    private final By cartCount = By.cssSelector("[data-test='cart-count'], .cart-count");
    private final By proceed = By.cssSelector("[data-test='proceed-checkout'], a.checkout, button.checkout");

    public CartPage(WebDriver driver){ this.driver = driver; this.waits = new Waits(driver); }

    public int getItemCount(){
        String c = waits.visible(cartCount).getText().replaceAll("\\D+","");
        return c.isEmpty()?0:Integer.parseInt(c);
    }

    public CheckoutPage proceedToCheckout(){
        waits.click(proceed);
        return new CheckoutPage(driver);
    }
}
