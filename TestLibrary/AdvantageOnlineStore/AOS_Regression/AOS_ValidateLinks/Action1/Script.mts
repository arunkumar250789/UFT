' Open the browser and navigate to the URL
Dim url
url = "http://advantageonlineshopping.com" ' Replace with the actual URL
SystemUtil.Run "chrome.exe", url

' Wait for the browser to load
Browser("micClass:=Browser").Page("micClass:=Page").Sync

' Get all link objects on the page
Dim links, link
Set links = Browser("micClass:=Browser").Page("micClass:=Page").ChildObjects(CreateDescriptionObject("html tag:=A"))

' Loop through all links and print their href attribute
For i = 0 To links.Count - 1
    Set link = links(i)
    ' Print the URL found in the href attribute of each link
    Print link.GetROProperty("href")
Next

' Clean up
Set link = Nothing
Set links = Nothing

