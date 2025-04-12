from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By


options = Options()
url = "https://www.nike.com/w/new-3n82y"
driver = webdriver.Chrome(options=options)

try:
    driver.get(url)
    clothing_list = driver.find_elements(By.CLASS_NAME, "product-card__body")
    driver.implicitly_wait(100)
    
    for e in clothing_list:
        print(e)
    print(clothing_list)  
finally:
    driver.quit()