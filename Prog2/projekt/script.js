function zobrazHoru(cislo)
{
    let vyska = "";
    let pohori = "";
    let stat = "";
    let rok = "";
    let zajimavost = "";

    if (cislo == 1)
    {
        vyska = "8 848,86 m";
        pohori = "Himálaj";
        stat = "Nepál / Čína";
        rok = "1953";
        zajimavost = "Nejvyšší hora světa. Tibetský název Chomolungma označuje bohyni matku světa.";
    }
    else if (cislo == 2)
    {
        vyska = "8 611 m";
        pohori = "Karakoram";
        stat = "Pákistán / Čína";
        rok = "1954";
        zajimavost = "Přezdívá se jí Savage Mountain, neboli divoká hora. Je známá mimořádně náročnými výstupy.";
    }
    else if (cislo == 3)
    {
        vyska = "8 586 m";
        pohori = "Himálaj";
        stat = "Nepál / Indie";
        rok = "1955";
        zajimavost = "Její název znamená Pět pokladů velkého sněhu. První horolezci se z úcty k místním tradicím zastavili těsně pod vrcholem.";
    }
    else if (cislo == 4)
    {
        vyska = "8 516 m";
        pohori = "Himálaj";
        stat = "Nepál / Čína";
        rok = "1956";
        zajimavost = "S Mount Everestem ji spojuje Jižní sedlo. Její název znamená Jižní vrchol.";
    }
    else if (cislo == 5)
    {
        vyska = "8 485 m";
        pohori = "Himálaj";
        stat = "Nepál / Čína";
        rok = "1955";
        zajimavost = "Makalu je známá svým výrazným pyramidovým tvarem se čtyřmi stěnami.";
    }
    else if (cislo == 6)
    {
        vyska = "8 188 m";
        pohori = "Himálaj";
        stat = "Nepál / Čína";
        rok = "1954";
        zajimavost = "Její název znamená Tyrkysová bohyně. Patří mezi technicky méně náročné osmitisícovky.";
    }
    else if (cislo == 7)
    {
        vyska = "8 167 m";
        pohori = "Himálaj";
        stat = "Nepál";
        rok = "1960";
        zajimavost = "Její název znamená Bílá hora. Na počátku 19. století byla považována za nejvyšší známou horu světa.";
    }
    else if (cislo == 8)
    {
        vyska = "8 163 m";
        pohori = "Himálaj";
        stat = "Nepál";
        rok = "1956";
        zajimavost = "Její název se překládá jako Hora ducha. Prvovýstup uskutečnila japonská expedice.";
    }
    else if (cislo == 9)
    {
        vyska = "8 126 m";
        pohori = "Himálaj";
        stat = "Pákistán";
        rok = "1953";
        zajimavost = "Přezdívá se jí Killer Mountain, neboli hora zabiják. Je známá svou obrovskou Rupálskou stěnou.";
    }
    else if (cislo == 10)
    {
        vyska = "8 091 m";
        pohori = "Himálaj";
        stat = "Nepál";
        rok = "1950";
        zajimavost = "První zdolaná osmitisícovka v historii. Je známá vysokým lavinovým nebezpečím.";
    }
    else if (cislo == 11)
    {
        vyska = "8 080 m";
        pohori = "Karakoram";
        stat = "Pákistán / Čína";
        rok = "1958";
        zajimavost = "Je známá také pod názvem Hidden Peak, neboli skrytý vrchol.";
    }
    else if (cislo == 12)
    {
        vyska = "8 051 m";
        pohori = "Karakoram";
        stat = "Pákistán / Čína";
        rok = "1957";
        zajimavost = "Název Broad Peak odkazuje na její mimořádně široký vrcholový hřeben.";
    }
    else if (cislo == 13)
    {
        vyska = "8 035 m";
        pohori = "Karakoram";
        stat = "Pákistán / Čína";
        rok = "1956";
        zajimavost = "Je označována také jako K4. Patří do skupiny hor Gasherbrum.";
    }
    else if (cislo == 14)
    {
        vyska = "8 027 m";
        pohori = "Himálaj";
        stat = "Čína";
        rok = "1964";
        zajimavost = "Nejnižší osmitisícovka a zároveň poslední osmitisícovka, na kterou se podařilo vystoupit.";
    }

    let detail = "<div class='detail'>";

    detail = detail + "<p><b>Nadmořská výška:</b> " + vyska + "</p>";
    detail = detail + "<p><b>Pohoří:</b> " + pohori + "</p>";
    detail = detail + "<p><b>Stát:</b> " + stat + "</p>";
    detail = detail + "<p><b>Prvovýstup:</b> " + rok + "</p>";
    detail = detail + "<p><b>Fun fact:</b> " + zajimavost + "</p>";
    detail = detail + "<button onclick='skryjHoru(" + cislo + ")'>Zavřít</button>";
    detail = detail + "</div>";

    document.getElementById("hora" + cislo).innerHTML = detail;
}

function skryjHoru(cislo)
{
    document.getElementById("hora" + cislo).innerHTML = "";
}

function vypocetPrevyseni()
{
    let zadanaVyska = document.getElementById("aktualniVyska").value;
    let vyska = Number(zadanaVyska);

    if (zadanaVyska == "" || vyska < 0 || vyska > 8000)
    {
        document.getElementById("vysledek").textContent = "Zadejte výšku od 0 do 8 000 m.";
    }
    else
    {
        let prevyseni = Math.round((8000 - vyska) * 100) / 100;

        document.getElementById("vysledek").textContent = "Zbývá vám " + prevyseni + " m.";
    }
}
