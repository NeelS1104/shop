from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.common.by import By
from pymongo import MongoClient

def getText(x):
    return x.text

def process_category(raw_category):
    gender = None
    general_category = raw_category

    if "Women's" in raw_category:
        gender = "Women"
        general_category = "Women"
    elif "Men's" in raw_category:
        gender = "Men"
        general_category = "Men"
    else:
        gender = "Unisex"
        general_category = "Unisex"

    return gender, general_category
def refine_category(category):
    cat = category.lower()
    if "hoodie" in cat:
        return "Hoodies"
    elif "crewneck" in cat or "sweatshirt" in cat:
        return "Crewnecks"
    elif "sweatpants" in cat or "jogger" in cat:
        return "Sweatpants"
    elif "pants" in cat:
        return "Pants"
    elif "shoes" in cat or "sneaker" in cat:
        return "Shoes"
    elif "shorts" in cat:
        return "Shorts"
    elif "t-shirt" in cat:
        return "Shirts"
    elif "skirt" in cat or "skort" in cat:
        return "Skirts"
    elif "dress" in cat:
        return "Dresses"
    elif "polo" in cat:
        return "Polos"
    # Add more as needed
    return category

client = MongoClient("mongodb+srv://aidanhenry:ROMq57oQXkDroKti@cluster0.ozdys8m.mongodb.net/shoppingApp?retryWrites=true&w=majority")
db = client["shoppingApp"]
collection = db["products"]

options = Options()
options.add_argument("--headless=new")
url = "https://www.newbalance.com/new-balance-shoes-clothing-and-accessories/clothing/"
driver = webdriver.Chrome(options=Options())
product_driver = webdriver.Chrome(options=options)



try:
    driver.get(url)
    name_list = driver.find_elements(By.CSS_SELECTOR, ".link.font-weight-bold.pname.text-underline.no-underline-lg")
    # price_list = driver.find_elements(By.CLASS_NAME, "product-card__price")
    # category_list = driver.find_elements(By.CLASS_NAME, "product-card__subtitle")
    # image_list = driver.find_elements(By.CLASS_NAME, "product-card__hero-image")
    # product_list = driver.find_elements(By.CLASS_NAME, "product-card__link-overlay")
    i = 0
    for e in name_list:
        # product_driver.get(product_list[i].get_attribute("href"))
        wait = WebDriverWait(driver, 20)
        # size_list = product_driver.find_elements(By.CSS_SELECTOR, ".u-full-width.u-full-height.d-sm-flx.flx-jc-sm-c.flx-ai-sm-c")
        product = {
            "Name": name_list[i].text 
            # "Price": price_list[i].text, 
            # "Category": refine_category(category_list[i].text),
            # "Gender": process_category(category_list[i].text)[0],
            # "Brand URL": "https://www.nike.com",
            # "Product URL": product_list[i].get_attribute("href"),
            # "Image URL": image_list[i].get_attribute("src"),
            # "Sizes": list(map(lambda element: element.text, size_list)),
            # "Score": product_driver.find_element(By.CSS_SELECTOR, "[data-testid='reviews-title-rating']").get_attribute("title").split()[0],
            # "Reviews": product_driver.find_element(By.CSS_SELECTOR, "[data-testid='reviews-title']").text[9:][:-1],
            # "Color": product_driver.find_element(By.CSS_SELECTOR, "[data-testid='product-description-color-description']").text[7:]
            }
        print("Product", i+1, name_list[i].text)
        i += 1

        # collection.insert_one(product)
    
        
finally:
    driver.quit()
    product_driver.quit()