package tests;

import framework.core.BaseTest;
import org.testng.Assert;
import org.testng.annotations.Test;
import pages.*;

public class CheckoutTests extends BaseTest {
    @Test
    public void checkoutWithCOD(){
        SearchResultsPage results = new HomePage(driver).search("T-Shirt");
        ProductPage product = results.openFirst();
        CartPage cart = product.addToCart();
        CheckoutPage checkout = cart.proceedToCheckout();
        checkout.fillAddress("123 MG Road", "Bengaluru", "560001");
        checkout.chooseCOD();
        checkout.placeOrder();
        Assert.assertTrue(checkout.isOrderSuccessful(), "Order success message not found");
    }
}
