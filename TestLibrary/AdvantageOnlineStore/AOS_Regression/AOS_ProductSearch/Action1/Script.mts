' Example of manually iterating through all rows in the Global Data sheet
Dim totalRows, currentRow
totalRows = DataTable.GetRowCount

For currentRow = 1 To totalRows
    DataTable.SetCurrentRow(currentRow)
    
    ' Access your test data
    Dim username, password, expectedResult
    username = DataTable("Username", dtGlobalSheet)
    password = DataTable("Password", dtGlobalSheet)
    
    'expectedResult = DataTable("ExpectedResult", dtGlobalSheet)
    
    ' Example: Using the data in some test operations
    'SwfWindow("LoginWindow").SwfEdit("Username").Set username
    'SwfWindow("LoginWindow").SwfEdit("Password").Set password
    'SwfWindow("LoginWindow").SwfButton("LoginButton").Click
    
    ' Add your validation code here

    ' Optionally, report results
    Reporter.ReportEvent micDone, "Login Test", "Tested with " & username & " expecting " & expectedResult
Next

