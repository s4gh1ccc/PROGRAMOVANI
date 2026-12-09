function prihlaseni()
{
    if (window.name == "EightThousanders")
    {
        document.body.style.display = "block";
    }
    else
    {
        let heslo = prompt("Pro vstup na web zadejte heslo:");

        if (heslo == "HORY")
        {
            window.name = "EightThousanders";
            document.body.style.display = "block";
        }
        else
        {
            alert("Nesprávné heslo. Přístup zamítnut.");
            document.body.innerHTML = "";
            document.body.style.display = "block";
        }
    }
}