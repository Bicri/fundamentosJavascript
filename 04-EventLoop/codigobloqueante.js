function GetListaMeses() {
    var token = GetToken();

    $("#cmbMes").empty();
    $("#cmbMes").append("<option value=''></option>");
    $.ajax({
        type: "GET",
        url: urlAPI + "indicadores/meses",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        headers: { "Authorization": "Bearer" + " " + _token },
        cache: false,
        async: false,
        success: function (data) {
            if (data.codigo === 200) {
                $.each(data.listaMeses, function (i, value) {
                    $("#cmbMes").append("<option value='" + value.mesId + "'>" + value.mes + "</option>");
                });
            }
        },
        error: function (XMLHttpRequest, textStatus, errorThrown) {
            alert("Status: " + textStatus +
                "\nError Consultar Servicios: " + errorThrown);
        }
    });
}