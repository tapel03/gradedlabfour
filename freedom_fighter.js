
//222070326
//TM SEEPE
document.addEventListener("DOMContentLoaded", function() 
{
    var mandelaGallery = document.getElementById("pics");
    var mandelaFavorites = document.getElementById("favorites");
    var mandelaActionsList = document.getElementById("actions");

    var mandelaMessage = document.createElement("p");
    document.body.appendChild(mandelaMessage);

    var mandelaCounter = document.createElement("p");
    document.body.appendChild(mandelaCounter);

    var mandelaSelectedCount = 0;
    var mandelaImages = mandelaGallery.querySelectorAll("img");

    var totalMandelaImages = mandelaImages.length;
    updateMandelaCounter();

    // Loop Mandela images
    for (var i = 0; i < mandelaImages.length; i++) 
    {
        mandelaImages[i].dataset.index = i;
        mandelaImages[i].title = mandelaImages[i].alt;

        mandelaImages[i].style.width = "100px";
        mandelaImages[i].style.height = "100px";
        mandelaImages[i].style.objectFit = "cover";
        mandelaImages[i].style.cursor = "pointer";
        mandelaImages[i].style.margin = "5px";

        mandelaImages[i].onclick = function() 
        {
            if (this.classList.contains("selected")) 
                {
                    return;
                }
            moveToMandelaFavorites(this);
        };
    }

    function moveToMandelaFavorites(mandelaImg) 
    {
        mandelaImg.classList.add("selected");
        mandelaImg.style.border = "3px solid green";
        mandelaFavorites.appendChild(mandelaImg);
        mandelaSelectedCount++;
        addMandelaAction("Moved " + mandelaImg.src + " to favorites");

        mandelaMessage.textContent = "Image " + (parseInt(mandelaImg.dataset.index) + 1) + " selected as favorite number " + mandelaSelectedCount;
        if (mandelaSelectedCount == totalMandelaImages) 
        {
            mandelaMessage.textContent = "All Mandela images have been selected!";
        }

        updateMandelaCounter();
    }

    mandelaFavorites.onclick = function(e) 
    {
        if (e.target.tagName != "IMG") 
        {
            return;
        }
        var mandelaImg = e.target;
        mandelaImg.classList.remove("selected");
        mandelaImg.style.border = "";

        var mandelaOriginalIndex = parseInt(mandelaImg.dataset.index);
        var mandelaChildren = mandelaGallery.children;
        var mandelaInserted = false;

        for (var i = 0; i < mandelaChildren.length; i++) 
        {
            if (parseInt(mandelaChildren[i].dataset.index) > mandelaOriginalIndex) 
            {
                mandelaGallery.insertBefore(mandelaImg, mandelaChildren[i]);
                mandelaInserted = true;
                break;
            }
        }

        if (mandelaInserted == false) 
        {
            mandelaGallery.appendChild(mandelaImg);
        }

        mandelaSelectedCount--;
        addMandelaAction("Reverted " + mandelaImg.src + " back to the main list");
        updateMandelaCounter();
    };

    function addMandelaAction(text) 
    {
        var mandelaListItem = document.createElement("li");
        mandelaListItem.textContent = text;
        mandelaActionsList.appendChild(mandelaListItem);
    }

    function updateMandelaCounter() 
    {
        mandelaCounter.textContent = "Remaining Mandela images: " + (totalMandelaImages - mandelaSelectedCount);
    }
});