import time
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver import ActionChains
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from pymongo import MongoClient

def process_category(raw_category):
    if "Women's" in raw_category:
        return "Women"
    elif "Men's" in raw_category:
        return "Men"
    else:
        return "Unisex"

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
    return "Misc"

# Set up MongoDB connection
client = MongoClient("mongodb+srv://aidanhenry:ROMq57oQXkDroKti@cluster0.ozdys8m.mongodb.net/shoppingApp?retryWrites=true&w=majority")
db = client["shoppingApp"]
collection = db["products"]

# Set up Chrome options
options = Options()
options.add_argument("--headless=new")
url = "https://www.adidas.com/us/best_sellers-clothing"

# Create two drivers: one for the main product listing and one for individual product pages
driver = webdriver.Chrome(options=options)
product_driver = webdriver.Chrome(options=options)

try:
    # # Navigate to the main page
    driver.get(url)
    time.sleep(5)  # initial pause to allow the page to load

    # SCROLL_PAUSE_TIME = 1
    # num_scrolls = 300  # Increase this number if needed

    # for i in range(num_scrolls):
    #     # Scroll down by 1000 pixels on each iteration
    #     main_driver.execute_script("window.scrollBy(0, 1000);")
    #     time.sleep(SCROLL_PAUSE_TIME)


    # After scrolling and/or clicking load more, requery for product elements
    name_list = driver.find_elements(By.CLASS_NAME, "product-card-description_name__xHvJ2")
    price_list = driver.find_elements(By.CLASS_NAME, "product-card-description_info__z_CcT")
    category_list = driver.find_elements(By.CLASS_NAME, "product-card-description_info__z_CcT")
    # image_list = main_driver.find_elements(By.CLASS_NAME, "product-card__hero-image")
    # product_list = main_driver.find_elements(By.CLASS_NAME, "product-card__link-overlay")
    print("Total products found:", len(name_list))

    # Iterate through all products found on the main page
    for i, prod_elem in enumerate(name_list):

        # Create product dictionary
        product = {
            "Name": name_list[i].text, 
            "Price": price_list[i].text,
            "Category": refine_category(name_list[i].text),
            "Gender": process_category(category_list[i].text),
            # "Brand URL": "https://www.nike.com",
            # "Product URL": product_url,
            # "Image URL": image_list[i].get_attribute("src"),
            # "Sizes": sizes,
            # "Score": score,
            # "Reviews": reviews,
            # "Color": color
        }
        print(product)
        # Uncomment the following line to insert each product into MongoDB
        # collection.insert_one(product)
        
finally:
    driver.quit()
    product_driver.quit()
