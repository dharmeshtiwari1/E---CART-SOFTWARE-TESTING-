# 1) Run all tests
mvn clean test

# 2) Override params (browser/baseUrl) from CLI
mvn clean test -Dbrowser=chrome -DbaseUrl=https://your-ecommerce-site.com

# 3) Allure report (if installed)
# Generate + open report
allure serve target/allure-results
