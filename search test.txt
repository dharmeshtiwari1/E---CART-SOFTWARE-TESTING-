package tests;

import framework.core.BaseTest;
import org.testng.Assert;
import org.testng.annotations.Test;
import pages.HomePage;
import pages.SearchResultsPage;

public class SearchTests extends BaseTest {
    @Test
    public void searchShowsResults(){
        SearchResultsPage results = new HomePage(driver).search("Laptop");
        Assert.assertTrue(results.resultCount() > 0, "Expected at least one product");
    }
}
