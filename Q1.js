document.addEventListener("DOMContentLoaded", 
    function() {
        //btn
        var CompareBtn = document.getElementById("compare-btn");
        var ClearBtn = document.getElementById("clear-btn");

        //txtbox
        var ExpectedBox = document.getElementById("expected");
        var ActualBox = document.getElementById("actual");

        //initialize list
        let ResultList = document.getElementById("result");
        
        //compare
        CompareBtn.addEventListener('click', () => 
            {
                //initialize
                ResultList.innerHTML = "";
                ResultList.style.backgroundColor = "";

                let expectedText = ExpectedBox.value;
                let actualText = ActualBox.value;

                if (expectedText == "" && actualText == "") 
                    {
                        ResultList.innerHTML = "<li>Please insert text in the boxes first!</li>";
                        return;
                    }
                //lists
                var Expected_lines = expectedText.split("\n");
                var Actual_lines = actualText.split("\n");
                var NumberOfLines = Math.max(Expected_lines.length, Actual_lines.length);

                 //looping an array
                for (var x = 0; x < NumberOfLines; x++) 
                    {
                        var Expected_line = Expected_lines[x] || "";
                        var Actual_line = Actual_lines[x] || "";

                        if (Expected_line != Actual_line) 
                            {
                                var ListItem = document.createElement("li");
                                ListItem.textContent = `Line ${x + 1}:
                                Expected: < ${Expected_line} 
                                Actual:   > ${Actual_line} `;

                                ResultList.appendChild(ListItem);
                            }
                    }
                 //lists
                if (Expected_lines.length != Actual_lines.length) 
                    {
                        var item = document.createElement("li");
                        item.textContent = "Lengths differ: < " + Expected_lines.length + ", > " + Actual_lines.length;
                        ResultList.appendChild(item);
                    }

                if (ResultList.children.length == 0) 
                    {
                        var item = document.createElement("li");
                        item.textContent = "No differences found";
                        ResultList.appendChild(item);
                        ResultList.style.backgroundColor = "lightgreen";
                    } 
                
                else 
                    {
                        ResultList.style.backgroundColor = 'red';
                    }
            });
        //clear
        ClearBtn.addEventListener('click', () => {
            ExpectedBox.value = "";
            ActualBox.value = "";
            ResultList.innerHTML = "";
            ResultList.style.backgroundColor = "";
        });
});