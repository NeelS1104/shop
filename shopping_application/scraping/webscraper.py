from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By

class Product:
  def __init__(self, name, price, image_url, photo_url):
    self.name = name
    self.price = price
    self.image_url = image_url
    self.photo_url = photo_url

options = Options()
options.add_argument("--headless=new")
url = "https://www.nike.com/w/new-3n82y"
driver = webdriver.Chrome(options=options)

try:
    driver.get(url)
    clothing_list = driver.find_elements(By.CLASS_NAME, "product-card__hero-image")
    
    for e in clothing_list:
        
        # print("TEXT: ", e.text)
        image_url = e.get_attribute('src')
        print("url: ", image_url)
finally:
    driver.quit()