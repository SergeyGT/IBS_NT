/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 99.97084264748761, "KoPercent": 0.029157352512391876};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9636299929922916, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "01_GoToLogin"], "isController": true}, {"data": [0.55, 500, 1500, "01_PurchaseLogin"], "isController": true}, {"data": [1.0, 500, 1500, "01_GoToLogin-60"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-3"], "isController": false}, {"data": [0.55, 500, 1500, "01_Purchase-29"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-26"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-27"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase_Get_images"], "isController": true}, {"data": [1.0, 500, 1500, "01_Purchase-20"], "isController": false}, {"data": [0.9005524861878453, 500, 1500, "01_AddProduct-76"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-21"], "isController": false}, {"data": [0.0, 500, 1500, "UC04_Purchase"], "isController": true}, {"data": [0.42032967032967034, 500, 1500, "01_AddProduct"], "isController": true}, {"data": [0.5, 500, 1500, "01_PurchasePaySafe"], "isController": true}, {"data": [1.0, 500, 1500, "01_AddProduct-71"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-19"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-70"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-17"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-18"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-75"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-15"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-74"], "isController": false}, {"data": [0.65, 500, 1500, "01_Purchase-16"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-73"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-13"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-72"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-14"], "isController": false}, {"data": [0.9958791208791209, 500, 1500, "01_AddProduct-68"], "isController": false}, {"data": [0.45, 500, 1500, "01_Purchase-11"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-67"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-12"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-10"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-7"], "isController": false}, {"data": [1.0, 500, 1500, "01_GoToLogin-61"], "isController": false}, {"data": [0.9, 500, 1500, "01_Purchase-6"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-9"], "isController": false}, {"data": [0.9447513812154696, 500, 1500, "01_AddProduct-69"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-8"], "isController": false}, {"data": [0.45, 500, 1500, "01_PurchaseAddToCart"], "isController": true}, {"data": [1.0, 500, 1500, "01_Purchase-5"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-4"], "isController": false}, {"data": [0.42032967032967034, 500, 1500, "UC03_SearchProduct"], "isController": true}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 10289, 3, 0.029157352512391876, 78.00495674992717, 0, 1275, 6.0, 296.0, 413.0, 518.0, 102.70615598079438, 439.73764500606416, 68.41057241911977], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["01_GoToLogin", 3216, 0, 0.0, 89.7587064676616, 53, 401, 87.0, 112.0, 121.0, 143.82999999999993, 32.14553450947074, 64.04561306786945, 47.7415436491079], "isController": true}, {"data": ["01_PurchaseLogin", 10, 0, 0.0, 549.2999999999998, 404, 627, 551.5, 624.1, 627.0, 627.0, 7.763975155279503, 26.54612286490683, 18.28780085403727], "isController": true}, {"data": ["01_GoToLogin-60", 3216, 0, 0.0, 1.9763681592039806, 0, 25, 2.0, 3.0, 4.0, 9.0, 32.17995156997338, 17.598411014829193, 16.404233124537214], "isController": false}, {"data": ["01_AddProduct-3", 10, 0, 0.0, 4.6, 2, 13, 3.0, 12.500000000000002, 13.0, 13.0, 11.695906432748536, 6.396198830409356, 5.962171052631579], "isController": false}, {"data": ["01_Purchase-29", 10, 0, 0.0, 704.5, 495, 889, 742.5, 877.9000000000001, 889.0, 889.0, 9.066183136899365, 5.205972348141432, 17.47188066636446], "isController": false}, {"data": ["01_Purchase-26", 10, 0, 0.0, 2.2, 1, 3, 2.0, 3.0, 3.0, 3.0, 30.864197530864196, 16.878858024691358, 17.67457561728395], "isController": false}, {"data": ["01_Purchase-27", 10, 0, 0.0, 5.8, 3, 10, 5.5, 9.8, 10.0, 10.0, 30.959752321981423, 17.233455882352942, 19.15029992260062], "isController": false}, {"data": ["01_Purchase_Get_images", 10, 0, 0.0, 41.5, 33, 45, 43.0, 45.0, 45.0, 45.0, 212.7659574468085, 13523.936170212766, 231.25831117021278], "isController": true}, {"data": ["01_Purchase-20", 10, 0, 0.0, 33.49999999999999, 21, 44, 34.0, 43.7, 44.0, 44.0, 28.328611898016998, 25.457020184135978, 31.17253895184136], "isController": false}, {"data": ["01_AddProduct-76", 362, 2, 0.5524861878453039, 442.779005524862, 45, 811, 442.0, 522.7, 544.6999999999999, 579.11, 3.676582606311128, 2.833678674170484, 2.4822248783782412], "isController": false}, {"data": ["01_Purchase-21", 10, 0, 0.0, 4.0, 2, 7, 4.0, 6.800000000000001, 7.0, 7.0, 30.48780487804878, 38.82431402439024, 11.44483612804878], "isController": false}, {"data": ["UC04_Purchase", 10, 1, 10.0, 2628.7000000000003, 1824, 2843, 2718.5, 2842.1, 2843.0, 2843.0, 2.846569883290635, 225.33074695772845, 42.91482084400797], "isController": true}, {"data": ["01_AddProduct", 364, 2, 0.5494505494505495, 1314.9285714285706, 337, 1915, 1316.5, 1534.0, 1570.0, 1689.75, 3.6325895173845355, 361.6433023507046, 18.80861285165762], "isController": true}, {"data": ["01_PurchasePaySafe", 10, 0, 0.0, 712.4999999999999, 508, 897, 749.5, 885.9000000000001, 897.0, 897.0, 8.944543828264758, 15.00656864937388, 27.892302101967797], "isController": true}, {"data": ["01_AddProduct-71", 362, 0, 0.0, 5.6298342541436455, 2, 305, 4.0, 7.0, 9.0, 21.0, 3.687293099057805, 63.90467834861217, 1.3359235739750446], "isController": false}, {"data": ["01_Purchase-19", 10, 0, 0.0, 4.699999999999999, 1, 18, 3.0, 17.000000000000004, 18.0, 18.0, 30.303030303030305, 16.571969696969695, 17.619554924242422], "isController": false}, {"data": ["01_AddProduct-70", 362, 0, 0.0, 4.160220994475136, 2, 24, 4.0, 6.0, 8.0, 15.740000000000009, 3.687293099057805, 101.98390151515152, 1.3359235739750446], "isController": false}, {"data": ["01_Purchase-17", 10, 0, 0.0, 11.0, 6, 17, 9.0, 17.0, 17.0, 17.0, 23.86634844868735, 13.284979116945108, 14.226581145584726], "isController": false}, {"data": ["01_Purchase-18", 10, 0, 0.0, 114.8, 71, 160, 122.0, 158.10000000000002, 160.0, 160.0, 20.491803278688522, 11.646708504098362, 17.189901383196723], "isController": false}, {"data": ["01_AddProduct-75", 362, 0, 0.0, 4.671270718232041, 2, 13, 4.0, 7.0, 7.849999999999966, 11.370000000000005, 3.687368217330631, 2.052538949100058, 2.1281588051195337], "isController": false}, {"data": ["01_Purchase-15", 10, 0, 0.0, 29.999999999999996, 21, 53, 28.0, 51.00000000000001, 53.0, 53.0, 23.148148148148145, 39.469401041666664, 24.47735821759259], "isController": false}, {"data": ["01_AddProduct-74", 362, 0, 0.0, 4.013812154696135, 2, 16, 4.0, 6.0, 8.0, 12.110000000000014, 3.6874057776147984, 55.63804987993012, 1.2423388606221735], "isController": false}, {"data": ["01_Purchase-16", 10, 0, 0.0, 529.7, 357, 641, 513.5, 640.5, 641.0, 641.0, 9.871668311944719, 7.825032391411649, 4.679402147087858], "isController": false}, {"data": ["01_AddProduct-73", 362, 0, 0.0, 4.317679558011047, 2, 28, 4.0, 7.0, 9.0, 15.110000000000014, 3.687368217330631, 91.26956526998258, 1.335950789677406], "isController": false}, {"data": ["01_Purchase-13", 10, 0, 0.0, 25.9, 19, 39, 24.5, 38.6, 39.0, 39.0, 22.88329519450801, 40.55974685354691, 23.929133295194507], "isController": false}, {"data": ["01_AddProduct-72", 362, 0, 0.0, 4.033149171270719, 2, 17, 4.0, 6.0, 8.0, 11.740000000000009, 3.6872555410691006, 41.121541288094846, 1.3359099665396839], "isController": false}, {"data": ["01_Purchase-14", 10, 0, 0.0, 3.3, 1, 8, 2.0, 7.800000000000001, 8.0, 8.0, 23.86634844868735, 13.051909307875896, 13.620599642004773], "isController": false}, {"data": ["01_AddProduct-68", 364, 0, 0.0, 332.76098901098874, 209, 620, 326.5, 399.5, 430.75, 506.75000000000057, 3.66274565048954, 2.9093266843347183, 1.7369878665261271], "isController": false}, {"data": ["01_Purchase-11", 10, 1, 10.0, 556.3000000000001, 216, 629, 583.5, 628.2, 629.0, 629.0, 15.898251192368837, 11.681488473767885, 10.718899046104928], "isController": false}, {"data": ["01_AddProduct-67", 364, 0, 0.0, 90.62912087912086, 60, 173, 87.0, 115.0, 121.0, 136.10000000000014, 3.645139646902132, 5.271505087798797, 3.6332869971660045], "isController": false}, {"data": ["01_Purchase-12", 10, 0, 0.0, 2.6999999999999997, 1, 5, 2.5, 4.9, 5.0, 5.0, 24.213075060532688, 13.241525423728815, 13.747540859564165], "isController": false}, {"data": ["01_Purchase-10", 10, 0, 0.0, 9.5, 7, 12, 9.5, 12.0, 12.0, 12.0, 769.2307692307693, 428.1850961538462, 487.07932692307696], "isController": false}, {"data": ["01_Purchase-7", 10, 0, 0.0, 11.1, 7, 15, 10.5, 15.0, 15.0, 15.0, 588.2352941176471, 16269.531249999998, 213.1204044117647], "isController": false}, {"data": ["01_GoToLogin-61", 3216, 0, 0.0, 87.78233830845768, 53, 398, 85.0, 109.0, 117.0, 141.0, 32.158392080395984, 46.48460936328184, 31.367396473926306], "isController": false}, {"data": ["01_Purchase-6", 10, 0, 0.0, 460.2, 325, 518, 466.0, 517.1, 518.0, 518.0, 19.083969465648856, 16.631381202290076, 8.05850429389313], "isController": false}, {"data": ["01_Purchase-9", 10, 0, 0.0, 9.900000000000002, 8, 14, 9.0, 13.9, 14.0, 14.0, 555.5555555555555, 13751.085069444445, 201.28038194444446], "isController": false}, {"data": ["01_AddProduct-69", 362, 0, 0.0, 426.8314917127071, 285, 808, 424.0, 505.7, 540.55, 677.4700000000006, 3.6743062463206186, 1.9944387421083614, 2.530922661943525], "isController": false}, {"data": ["01_Purchase-8", 10, 0, 0.0, 20.5, 15, 26, 20.0, 25.8, 26.0, 26.0, 384.61538461538464, 4289.362980769231, 139.34795673076923], "isController": false}, {"data": ["01_PurchaseAddToCart", 10, 1, 10.0, 1325.4, 868, 1435, 1376.0, 1434.9, 1435.0, 1435.0, 6.920415224913495, 72.65962910899654, 58.92895761245674], "isController": true}, {"data": ["01_Purchase-5", 10, 0, 0.0, 9.1, 6, 12, 9.0, 12.0, 12.0, 12.0, 50.505050505050505, 28.11316287878788, 22.638494318181817], "isController": false}, {"data": ["01_Purchase-4", 10, 0, 0.0, 75.4, 60, 102, 69.5, 101.9, 102.0, 102.0, 10.976948408342482, 15.852257135016465, 10.704668633369923], "isController": false}, {"data": ["UC03_SearchProduct", 364, 2, 0.5494505494505495, 1314.9285714285706, 337, 1915, 1316.5, 1534.0, 1570.0, 1689.75, 3.6325895173845355, 361.6433023507046, 18.80861285165762], "isController": true}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["401", 3, 100.0, 0.029157352512391876], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 10289, 3, "401", 3, "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["01_AddProduct-76", 362, 2, "401", 2, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["01_Purchase-11", 10, 1, "401", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
