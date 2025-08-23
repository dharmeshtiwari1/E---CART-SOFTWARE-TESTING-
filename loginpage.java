package pages;

import framework.utils.Waits;
import org.openqa.selenium.*;

public class LoginPage {
    private final WebDriver driver; private final Waits waits;
    private final By email = By.id("email");
    private final By password = By.id("password");
    private final By loginBtn = By.cssSelector("button[type='submit'], #loginBtn");
    private final By error = By.cssSelector(".error, [data-test='login-error']");

    public LoginPage(WebDriver driver){ this.driver = driver; this.waits = new Waits(driver); }

    public void login(String user, String pass){
        waits.type(email, user);
        waits.type(password, pass);
        waits.click(loginBtn);
    }

    public boolean isError(){ return !driver.findElements(error).isEmpty(); }
}
