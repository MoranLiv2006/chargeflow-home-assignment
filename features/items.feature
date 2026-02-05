Feature: Items Page

  Background:
    Given I'm on the dashboard page after I logged in successfully
    And I click on the items button
    And the items table is visible

  Scenario: Items page loads correctly
    Then the items page title is visible and correct
    And the number of rows should be 5
    And all rows should have ID, title, amount, and status

  @smoke
  Scenario: Check item row content
    Then all item IDs should start with "ITM-100"
    And all status badges should be valid

  Scenario: Open item dialog for first row
    When I click on the first item from the items list
    Then a dialog should be open
    Then the dialog should show the correct title, amount, and status

  Scenario: Dialog close button
    When I click on the first item from the items list
    Then a dialog should be open
    When I click on the "Close" button
    Then the dialog should be closed
    And the items table is visible

  @smoke
  Scenario: Dialog Mark as Reviewed button
    When I click on the first item from the items list
    Then a dialog should be open
    When I click on the "Mark as Reviewed" button
    Then the status should change to "Reviewed"
    And the "Mark as Reviewed" button should not be visible

  @smoke
  Scenario: Marking item as Review should be reflect in the items table as well
    When I click on the first item from the items list
    Then a dialog should be open
    When I click on the "Mark as Reviewed" button
    Then the status should change to "Reviewed"
    When I click on the "Close" button
    Then the status of the first item should be "Reviewed"

  Scenario: Click on Logout tab navigates properly
    When I click on the logout button
    Then I navigate back to the login page

  Scenario: Click on Dashboard tab navigates properly
    When I click on the dashboard button
    Then the dashboard title should be visible and matched