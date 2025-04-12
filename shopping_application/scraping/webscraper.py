from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from pymongo import MongoClient
import csv

def getText(x):
    return x.text

client = MongoClient("mongodb+srv://aidanhenry:ROMq57oQXkDroKti@cluster0.ozdys8m.mongodb.net/shoppingApp?retryWrites=true&w=majority")
db = client["shoppingApp"]
collection = db["products"]

options = Options()
options.add_argument("--headless=new")
url = "https://www.nike.com/w/new-3n82y"
driver = webdriver.Chrome(options=options)
product_driver = webdriver.Chrome(options=Options())



try:
    driver.get(url)
    name_list = driver.find_elements(By.CLASS_NAME, "product-card__title")
    price_list = driver.find_elements(By.CLASS_NAME, "product-card__price")
    category_list = driver.find_elements(By.CLASS_NAME, "product-card__subtitle")
    image_list = driver.find_elements(By.CLASS_NAME, "product-card__hero-image")
    product_list = driver.find_elements(By.CLASS_NAME, "product-card__link-overlay")
    i = 0
    for e in name_list:
        product_driver.get(product_list[i].get_attribute("href"))
        print(product_list[i].get_attribute("href"))
        product = {
            "Name": name_list[i].text, 
            "Price": price_list[i].text, 
            "Category": category_list[i].text,
            "Brand URL": "https://www.nike.com",
            "Product URL": product_list[i].get_attribute("href"),
            "Image URL": image_list[i].get_attribute("src"),
            "Sizes": map(getText, product_driver.find_elements(By.CLASS_NAME, "u-full-width u-full-height d-sm-flx flx-jc-sm-c flx-ai-sm-c")),
            "Score": product_driver.find_element(By.CLASS_NAME, "reviews-title-rating").get_attributes("title"),
            "Reviews": product_driver.find_element(By.ClASS_NAME, "reviews-title").text,
            "Colors": []
            }
        i += 1
        # collection.insert_one(product)
        print(product)
        product_driver.quit()
finally:
    driver.quit()