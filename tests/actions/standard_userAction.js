import standard_userObject from "../objects/standard_userObject";

export default class standard_userAction {
  constructor(page) {
    this.page = page;
    this.locators = new standard_userObject(page);
  }

  async enterUsername(username){
    await this.locators.username.type(username);
  }

  async enterPassword(password){
    await this.locators.password.type(password);
  }

  async clickOnLoginButton(){
    await this.locators.loginButton.click();
  }
  

  async resetAppState() {

    await this.locators.menuButton.click();
    await this.locators.resetLink.click();
  } 
  

  async addThreeProducts() {
    const buttons = this.page.locator(this.locators.addToCartButtons);
    await buttons.nth(0).click();
    await buttons.nth(1).click();
    await buttons.nth(2).click();
  }

  async goToCart() {
    await this.locators.cartIcon.click();
    
  }

  async getCartItemCount() {
    return await this.locators.cartItems.count();
   
  }

  async checkout() {
    await this.locators.checkoutButton.click();
    await this.locators.firstName.type('Demo');
    await this.locators.lastName.type('User');
    await this.locators.postalCode.type('2345');
    await this.locators.continueButton.click();
  }
    

  async getTotalPrice() {
    return await this.locators.totalPrice.textContent();
  }

  async finishOrder() {
    await this.locators.finishOrder.click();
  }

  async getSuccessMessage() {
    return await this.locators.successMessage.textContent();

  }

  async logout() {
    await this.locators.menuButton.click();
    await this.locators.logout.click();
  }
}

