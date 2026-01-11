export default class performance_object {
  constructor(page) {
    
    this.page= page;
     // Login
    this.username = page.locator ("//input[@id='user-name']");
    this.password = page.locator ("//input[@id='password']");
    this.loginButton = page.locator ("//input[@id='login-button']");

    // Menu
    this.menuButton = page.locator ("//button[@id='react-burger-menu-btn']");
    this.resetLink = page.locator ("//a[@id='reset_sidebar_link']");
    this.crossLButton = page.locator ("//button[@id='react-burger-cross-btn']");
    this.logoutLink = page.locator ("//a[@id='logout_sidebar_link']");

    //Sort
      this.sortDropdown = page.locator("//select[@data-test='product_sort_container']");

    // Products
    this.addToCartButtons = page.locator ("//button[text()='Add to cart']");
    this.cartIcon = page.locator ("//a[@class='shopping_cart_link']");

    // Cart
    this.cartItems = page.locator ("//div[@class='inventory_item_name']");
    this.checkoutButton = page.locator ("//button[@id='checkout']");

    // Checkout form
    this.firstName = page.locator ("//input[@id='first-name']");
    this.lastName = page.locator ("//input[@id='last-name']");
    this.postalCode = page.locator ("//input[@id='postal-code']");
    this.continueButton = page.locator ("//input[@id='continue']");
    
    
    // Overview
    this.totalPrice = page.locator ("//div[@class='summary_total_label']");
    this.finishButton = page.locator ("//button[@id='finish']");

    // Confirmation
    this.successMessage = page.locator ("//h2[@class='complete-header']");
  }
}