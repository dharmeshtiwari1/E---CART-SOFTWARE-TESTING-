package pages;

import framework.utils.Waits;
import org.openqa.selenium.*;

public class CheckoutPage {
    private final WebDriver driver; private final Waits waits;

    private final By addressLine1 = By.id("address1");
    private final By city = By.id("city");
    private final By postcode = By.id("postcode");
    private final By paymentCod = By.cssSelector("[data-test='pay-cod'], #cod");
    private final By placeOrder = By.cssSelector("[data-test='place-order'], button.place-order");
    private final By orderSuccess = By.cssSelector("[data-test='order-success'], .order-success, .thank-you");

    public CheckoutPage(WebDriver driver){ this.driver = driver; this.waits = new Waits(driver); }

    public void fillAddress(String a1, String c, String p){
        waits.type(addressLine1, a1);
        waits.type(city, c);
        waits.type(postcode, p);
    }
    public void chooseCOD(){ waits.click(paymentCod); }
    public void placeOrder(){ waits.click(placeOrder); }
    public boolean isOrderSuccessful(){ return !driver.findElements(orderSuccess).isEmpty(); }
}
