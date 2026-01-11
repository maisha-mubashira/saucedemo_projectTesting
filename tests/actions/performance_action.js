  import performance_object from "../objects/performance_object"; 
  
  export default class performance_object {
    constructor(page) {
      this.page = page;
      this.locators = new performance_object(page);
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
  
      await this.page.locator.menuButton.click();
      await this.page.locator.resetLink.click();
    } 
    
    async sortByZtoA() {
    await this.page.locator.selectOption('za');
  }
   async firstProduct(){
    await this.page.locator.addToCartButtons.first().click;
   }
    async goToCart() {
      await this.page.locator.cartIcon,click();
      
    }
   async getProductNames() {
    return await this.page.locator.allTextContents();
  }
   
  
    async checkout() {
      await this.page.locator.checkoutButton.click();
      await this.page.locator.firstName.type('Demo');
      await this.page.locator.lastName.type('User');
      await this.page.locator.postalCode.type('2345');
      await this.page.locator.continueButton.click();
    }
     
    async getTotalPrice() {
      return await this.page.locator.getTotalPrice.textContent();
    }
  
    async finishOrder() {
      await this.page.locator.finishOrder.click();
    }
  
    async getSuccessMessage() {
      return await this.page.locator(this.obj.successMessage).textContent();
    }
  
    async logout() {
      await this.page.locator.menuButton.click();
      await this.page.locator.resetLink.click();
      await this.page.locator.logout.click();
    }
  }
  
  