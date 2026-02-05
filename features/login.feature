Feature: Login Functionality

  Background:
    Given I am on the login page


  Scenario: Titles validation
    Then The title and the subtitle should be visible and correct

  @smoke
  Scenario: Successful login with valid credentials
    When I login with valid credentials
    Then I should be redirected to the Dashboard page

  @negative
  Scenario: Validation for wrong email
    When I enter email "wrong@email.com" and password "Password123!"
    Then I should see an error message

  @negative
  Scenario: Validation for wrong password
    When I enter email "qa@chargeflow.com" and password "123"
    Then I should see an error message

  @negative
  Scenario: Validation for empty email
    When I enter email "" and password "123"
    Then I should see a validation alert "Please fill out this field" in the email input

  @negative
  Scenario: Validation for empty password
    When I enter email "qa@chargeflow.com" and password ""
    Then I should see a validation alert "Please fill out this field" in the password input

  @accessibility
  Scenario: Login page meets accessibility standards
    Then the page should be accessible

