package tests;

import framework.core.BaseTest;
import org.testng.Assert;
import org.testng.annotations.Test;
import pages.HomePage;
import pages.LoginPage;

public class LoginTests extends BaseTest {
    @Test
    public void loginWithValidCreds(){
        HomePage home = new HomePage(driver);
        LoginPage login = home.goToLogin();
        login.login("testuser@example.com", "Test@123");
        Assert.assertTrue(driver.getPageSource().contains("My Account") || driver.getTitle().contains("Account"));
    }

    @Test
    public void loginWithInvalidCreds(){
        HomePage home = new HomePage(driver);
        LoginPage login = home.goToLogin();
        login.login("bad@example.com", "wrong");
        Assert.assertTrue(login.isError(), "Expected login error message");
    }
}
