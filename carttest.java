package tests;

import framework.core.BaseTest;
import org.testng.Assert;
import org.testng.annotations.Test;
import pages.*;

public class CartTests extends BaseTest {
    @Test
    public void addProductToCart(){
        SearchResultsPage results = new HomePage(driver).search("Headphones");
        ProductPage product = results.openFirst();
        CartPage cart = product.addToCart();
        Assert.assertTrue(cart.getItemCount() >= 1, "Cart count should be >= 1");
    }
}
