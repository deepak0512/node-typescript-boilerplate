Feature: Web preview of repository metadata
  As a repository maintainer
  I want to preview the doc-sync output in a browser
  So that I can check it before updating my documentation

  Scenario: Preview a valid repository
    Given the web UI is open
    When I enter "jsynowiec/node-typescript-boilerplate" and click Preview
    Then I see a Markdown table with the repository metadata
    And no error is shown

  Scenario: Reject a malformed repository name
    Given the web UI is open
    When I enter "not-a-repo" and click Preview
    Then I see an error mentioning an invalid repository
    And no result is shown

  Scenario: Show an error when GitHub cannot find the repository
    Given the web UI is open
    When I enter a repository that GitHub reports as not found
    Then I see a "could not be fetched" style error
    And no result is shown

  Scenario: Leave the input empty
    Given the web UI is open
    When I click Preview without entering anything
    Then the browser blocks the submission as the field is required
