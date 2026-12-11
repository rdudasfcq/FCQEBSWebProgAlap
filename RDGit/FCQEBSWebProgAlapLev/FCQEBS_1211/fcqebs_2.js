$(document).ready(function () {
    $("#load_data").click(function () {
        $("#area").html("");
        $("#area").append("<h2>TOKAJ HEGYALJA EGYETEM</h2>");

        $.getJSON("orarendfcqebs.json", function (data) {
            let orarend = data.fcqebs_orarend;
            let elsoOra = orarend.ora[0];

            $("#area").append("<b>Cím:</b>");
            $("#area").append("&nbsp;" + elsoOra.cim[0].iranyitoszam);
            $("#area").append("&nbsp;" + elsoOra.cim[0].varos);
            $("#area").append("&nbsp;" + elsoOra.cim[0].utca + "<br><br>");

            $("#area").append("<b>Telefonszám:</b><br><ul>");
            for (let i = 0; i < elsoOra.telefonszam.length; i++) {
                $("#area").append("<li>" + elsoOra.telefonszam[i].tipus + ":&nbsp;&nbsp;"
                    + elsoOra.telefonszam[i].szam + "</li>");
            }
            $("#area").append("</ul><br><br><b>THE, PTI Órarend 2026 ősz</b><br><br>");

            for (let i = 0; i < orarend.ora.length; i++) {
                $("#area").append("<b>Tárgy:</b>&nbsp;" + orarend.ora[i].targy + "<br><br>");

                $("#area").append("<b>Időpont:</b>&nbsp;Nap:&nbsp;" + orarend.ora[i].idopont.nap
                    + "<br>&nbsp;Tól:&nbsp;" + orarend.ora[i].idopont.tol + "<br>&nbsp;Ig:&nbsp;"
                    + orarend.ora[i].idopont.ig + "<br><br>");

                $("#area").append("<b>Helyszín:</b>&nbsp;" + orarend.ora[i].helyszin + "<br><br>");
                $("#area").append("<b>Oktató:</b>&nbsp;" + orarend.ora[i].oktato + "<br><br>");
                $("#area").append("<b>Szak:</b>&nbsp;" + orarend.ora[i].szak + "<br><br>");

                if (orarend.ora[i].tipus) {
                    $("#area").append("<b>Típus:</b>&nbsp;" + orarend.ora[i].tipus + "<br><br>");
                }
                $("#area").append("<hr><br>");
            }
        });
    });
});