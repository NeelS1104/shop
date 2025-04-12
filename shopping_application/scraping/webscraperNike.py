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
url = "https://www.nike.com/w/clothing-6ymx6"

# Create two drivers: one for the main product listing and one for individual product pages
main_driver = webdriver.Chrome(options=Options())
product_driver = webdriver.Chrome(options=options)

try:
    # Navigate to the main page
    main_driver.get(url)
    time.sleep(3)  # initial pause to allow the page to load

    SCROLL_PAUSE_TIME = 1
    num_scrolls = 300  # Increase this number if needed

    for i in range(num_scrolls):
        # Scroll down by 1000 pixels on each iteration
        main_driver.execute_script("window.scrollBy(0, 1000);")
        time.sleep(SCROLL_PAUSE_TIME)


    # After scrolling and/or clicking load more, requery for product elements
    name_list = main_driver.find_elements(By.CLASS_NAME, "product-card__title")
    price_list = main_driver.find_elements(By.CLASS_NAME, "product-card__price")
    category_list = main_driver.find_elements(By.CLASS_NAME, "product-card__subtitle")
    image_list = main_driver.find_elements(By.CLASS_NAME, "product-card__hero-image")
    product_list = main_driver.find_elements(By.CLASS_NAME, "product-card__link-overlay")

    print("Total products found:", len(product_list))

    # Iterate through all products found on the main page
    for i, prod_elem in enumerate(product_list):
        product_url = prod_elem.get_attribute("href")
        product_driver.get(product_url)
        wait = WebDriverWait(product_driver, 20)

        # Get available sizes
        size_list = product_driver.find_elements(
            By.CSS_SELECTOR, 
            ".u-full-width.u-full-height.d-sm-flx.flx-jc-sm-c.flx-ai-sm-c"
        )
        sizes = [element.text for element in size_list]

        # Extract additional product details
        score_elem = wait.until(EC.presence_of_element_located(
            (By.CSS_SELECTOR, "[data-testid='reviews-title-rating']")
        ))
        score = score_elem.get_attribute("title").split()[0]

        review_elem = wait.until(EC.presence_of_element_located(
            (By.CSS_SELECTOR, "[data-testid='reviews-title']")
        ))
        reviews_text = review_elem.text
        reviews = reviews_text[9:][:-1]  

        color_elem = wait.until(EC.presence_of_element_located(
            (By.CSS_SELECTOR, "[data-testid='product-description-color-description']")
        ))
        color = color_elem.text[7:]  

        # Create product dictionary
        product = {
            "Name": name_list[i].text, 
            "Price": price_list[i].text, 
            "Category": refine_category(category_list[i].text),
            "Gender": process_category(category_list[i].text),
            "Brand URL": "https://www.nike.com",
            "Product URL": product_url,
            "Image URL": image_list[i].get_attribute("src"),
            "Sizes": sizes,
            "Score": score,
            "Reviews": reviews,
            "Color": color
        }
        print("Product", i+1, product["Name"])
        # Uncomment the following line to insert each product into MongoDB
        # collection.insert_one(product)
        
finally:
    main_driver.quit()
    product_driver.quit()
