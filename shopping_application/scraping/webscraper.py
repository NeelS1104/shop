from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
import csv

class Product:
  def __init__(self, name, category, price, url, photo_url):
    self.name = name
    self.category = category
    self.price = price
    self._url = url
    self.photo_url = photo_url

options = Options()
options.add_argument("--headless=new")
url = "https://www.nike.com/w/new-3n82y"
driver = webdriver.Chrome(options=options)
product_list = []
try:
    driver.get(url)
    name_list = driver.find_elements(By.CLASS_NAME, "product-card__title")
    price_list = driver.find_elements(By.CLASS_NAME, "product-card__price")
    category_list = driver.find_elements(By.CLASS_NAME, "product-card__subtitle")
    image_list = driver.find_elements(By.CLASS_NAME, "product-card__hero-image")
    i = 0
    for e in name_list:
        list = [
            name_list[i].text, 
            price_list[i].text, 
            category_list[i].text,
            "https://www.nike.com",
            image_list[i].get_attribute("src")]
        
        i += 1
        product_list.append(list)
    with open("output.csv", "w", newline="") as csvfile:
        writer = csv.writer(csvfile)
        for item in product_list:
            writer.writerow([item])
    print(product_list)
    print(len(product_list))
finally:
    driver.quit()