Feature: Dashboard Page

  Background:
    Given I'm on the dashboard page after I logged in successfully

  @smoke
  Scenario: Dashboard loads correctly
    Then the dashboard title should be visible and matched
    And the welcome message should contain the user email
    And the number of cards should be 2

  Scenario: Validate cards titles are as expected
    Then cards titles should be either "Open Items" or "Reviewed Items"

  Scenario: Click on Items tab navigates properly
    When I click on the items button
    Then I navigate to the items page

  Scenario: Click on Logout tab navigates properly
    When I click on the logout button
    Then I navigate back to the login page