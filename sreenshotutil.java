package framework.utils;

import org.openqa.selenium.*;
import org.apache.commons.io.FileUtils;
import java.io.File;
import java.nio.file.Files;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class ScreenshotUtil {
    public static String take(WebDriver driver, String name){
        try{
            File src = ((TakesScreenshot)driver).getScreenshotAs(OutputType.FILE);
            String stamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
            File dest = new File("target/screenshots/"+name+"_"+stamp+".png");
            dest.getParentFile().mkdirs();
            FileUtils.copyFile(src, dest);
            return dest.getAbsolutePath();
        }catch(Exception e){ return null; }
    }
}
