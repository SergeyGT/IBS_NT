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

    var data = {"OkPercent": 99.91017397881997, "KoPercent": 0.08982602118003026};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7335962378730653, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "01_GoToLogin"], "isController": true}, {"data": [0.0449438202247191, 500, 1500, "01_PurchaseLogin"], "isController": true}, {"data": [1.0, 500, 1500, "01_GoToLogin-60"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-3"], "isController": false}, {"data": [0.011235955056179775, 500, 1500, "01_Purchase-29"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-26"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-27"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase_Get_images"], "isController": true}, {"data": [1.0, 500, 1500, "01_Purchase-20"], "isController": false}, {"data": [0.023076923076923078, 500, 1500, "01_AddProduct-76"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-21"], "isController": false}, {"data": [0.0, 500, 1500, "UC04_Purchase"], "isController": true}, {"data": [0.0, 500, 1500, "01_AddProduct"], "isController": true}, {"data": [0.011235955056179775, 500, 1500, "01_PurchasePaySafe"], "isController": true}, {"data": [1.0, 500, 1500, "01_AddProduct-71"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-19"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-70"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-17"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-18"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-75"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-15"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-74"], "isController": false}, {"data": [0.04119850187265917, 500, 1500, "01_Purchase-16"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-73"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-13"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-72"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-14"], "isController": false}, {"data": [0.038461538461538464, 500, 1500, "01_AddProduct-68"], "isController": false}, {"data": [0.02247191011235955, 500, 1500, "01_Purchase-11"], "isController": false}, {"data": [0.9995192307692308, 500, 1500, "01_AddProduct-67"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-12"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-10"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-7"], "isController": false}, {"data": [1.0, 500, 1500, "01_GoToLogin-61"], "isController": false}, {"data": [0.052434456928838954, 500, 1500, "01_Purchase-6"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-9"], "isController": false}, {"data": [0.027884615384615386, 500, 1500, "01_AddProduct-69"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-8"], "isController": false}, {"data": [0.0, 500, 1500, "01_PurchaseAddToCart"], "isController": true}, {"data": [1.0, 500, 1500, "01_Purchase-5"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-4"], "isController": false}, {"data": [0.0, 500, 1500, "UC03_SearchProduct"], "isController": true}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 21152, 19, 0.08982602118003026, 980.8235155068115, 0, 70274, 15.0, 5050.0, 5557.0, 6801.990000000002, 106.6516074381832, 655.8575639612787, 65.91991372089417], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["01_GoToLogin", 2439, 0, 0.0, 143.31447314473127, 56, 456, 132.0, 217.0, 254.0, 330.5999999999999, 12.299918303125661, 24.5107318158265, 18.267471926155103], "isController": true}, {"data": ["01_PurchaseLogin", 267, 0, 0.0, 4510.539325842697, 487, 9727, 4955.0, 6104.8, 6366.799999999999, 8862.199999999992, 1.4724697785228977, 4.923484652122121, 3.605237297880085], "isController": true}, {"data": ["01_GoToLogin-60", 2439, 0, 0.0, 5.248052480524803, 0, 114, 3.0, 15.0, 18.0, 28.199999999999818, 12.308608456049337, 6.73127024940198, 6.274505482478275], "isController": false}, {"data": ["01_AddProduct-3", 267, 0, 0.0, 10.205992509363293, 1, 51, 9.0, 18.0, 20.0, 31.15999999999991, 1.506848541968836, 0.8240577963892071, 0.7681395887770823], "isController": false}, {"data": ["01_Purchase-29", 267, 0, 0.0, 6527.640449438202, 588, 14662, 6052.0, 9606.800000000001, 10365.8, 11761.239999999996, 1.3963704827153391, 0.8355710017781497, 2.664124400201349], "isController": false}, {"data": ["01_Purchase-26", 267, 0, 0.0, 3.3970037453183513, 0, 70, 2.0, 7.0, 9.0, 12.95999999999998, 1.4415523413077633, 0.788348936652683, 0.8267540574029382], "isController": false}, {"data": ["01_Purchase-27", 267, 0, 0.0, 7.299625468164793, 2, 55, 5.0, 14.0, 18.599999999999994, 31.239999999999952, 1.4415289925494006, 0.8024135993683188, 0.8929045948736638], "isController": false}, {"data": ["01_Purchase_Get_images", 267, 0, 0.0, 32.573033707865164, 9, 134, 26.0, 54.20000000000002, 81.79999999999998, 133.0, 1.491345171001994, 94.79362743181426, 1.6209640384035346], "isController": true}, {"data": ["01_Purchase-20", 267, 0, 0.0, 44.04868913857678, 17, 143, 38.0, 69.0, 82.19999999999999, 136.91999999999996, 1.4411555152535787, 1.2811624157301855, 1.5883135343124555], "isController": false}, {"data": ["01_AddProduct-76", 1040, 13, 1.25, 4856.00673076923, 367, 11905, 5103.0, 6125.0, 6461.249999999999, 7450.169999999995, 5.333005148401124, 4.099542391942547, 3.6001790915430845], "isController": false}, {"data": ["01_Purchase-21", 267, 0, 0.0, 13.838951310861423, 2, 60, 13.0, 23.0, 27.599999999999994, 42.519999999999925, 1.441567907566882, 1.835746632292201, 0.5423911906433064], "isController": false}, {"data": ["UC04_Purchase", 267, 4, 1.4981273408239701, 20509.96254681647, 7390, 31080, 20551.0, 25255.800000000007, 26337.0, 29025.91999999999, 1.3517686906069795, 106.94275277789731, 20.498922927984143], "isController": true}, {"data": ["01_AddProduct", 1040, 15, 1.4423076923076923, 14346.802884615397, 5016, 78886, 14737.0, 17839.7, 18571.899999999998, 19900.869999999984, 5.242860383636226, 524.7466151018955, 27.235186713886016], "isController": true}, {"data": ["01_PurchasePaySafe", 267, 0, 0.0, 6538.337078651683, 595, 14693, 6060.0, 9615.4, 10372.4, 11774.839999999997, 1.3963266672245, 2.3764130780112542, 4.3297627911628735], "isController": true}, {"data": ["01_AddProduct-71", 1040, 0, 0.0, 15.399038461538463, 4, 65, 14.0, 25.0, 30.0, 43.58999999999992, 5.469337526492104, 94.78938777603062, 1.9815666233677445], "isController": false}, {"data": ["01_Purchase-19", 267, 0, 0.0, 9.000000000000005, 1, 79, 7.0, 18.0, 20.599999999999994, 42.559999999999945, 1.441420041677014, 0.788276585292117, 0.8393469122164398], "isController": false}, {"data": ["01_AddProduct-70", 1040, 0, 0.0, 7.024999999999994, 2, 44, 5.0, 13.0, 19.0, 33.179999999999836, 5.469222476400831, 151.2688661881097, 1.9815249401803792], "isController": false}, {"data": ["01_Purchase-17", 267, 0, 0.0, 7.655430711610485, 2, 32, 6.0, 14.0, 18.0, 29.319999999999993, 1.4406189805597371, 0.801907049725635, 0.8599832669677399], "isController": false}, {"data": ["01_Purchase-18", 267, 0, 0.0, 91.26966292134833, 42, 222, 83.0, 135.20000000000002, 153.2, 219.0, 1.4397799886758877, 0.8183124545013346, 1.2093324081938042], "isController": false}, {"data": ["01_AddProduct-75", 1040, 0, 0.0, 7.44230769230769, 2, 47, 6.0, 13.0, 17.0, 33.58999999999992, 5.468388507971228, 3.0439271968199217, 3.1560718830185506], "isController": false}, {"data": ["01_Purchase-15", 267, 0, 0.0, 34.269662921348306, 12, 142, 30.0, 53.20000000000002, 67.0, 102.83999999999975, 1.461196210740613, 2.488685306495482, 1.547614833193781], "isController": false}, {"data": ["01_AddProduct-74", 1040, 0, 0.0, 6.943269230769236, 1, 58, 5.0, 13.0, 17.0, 28.589999999999918, 5.4687623244343255, 82.52276898160078, 1.8425029315721115], "isController": false}, {"data": ["01_Purchase-16", 267, 0, 0.0, 4564.101123595503, 340, 12690, 4914.0, 5901.4, 6309.0, 7109.48, 1.4209534757479962, 1.1155041923449458, 0.6747876303205927], "isController": false}, {"data": ["01_AddProduct-73", 1040, 0, 0.0, 7.049999999999998, 2, 65, 5.0, 12.0, 17.0, 32.58999999999992, 5.468819839195662, 135.36397230884108, 1.9813790628335848], "isController": false}, {"data": ["01_Purchase-13", 267, 0, 0.0, 34.74531835205993, 13, 126, 32.0, 53.20000000000002, 62.599999999999994, 95.35999999999984, 1.4612601864064494, 2.5872580899495947, 1.5305584497233458], "isController": false}, {"data": ["01_AddProduct-72", 1040, 0, 0.0, 6.762499999999997, 2, 63, 5.0, 13.0, 17.0, 28.589999999999918, 5.4691937146343, 60.994328340941124, 1.9815145196575443], "isController": false}, {"data": ["01_Purchase-14", 267, 0, 0.0, 2.92883895131086, 0, 21, 2.0, 6.0, 8.0, 16.319999999999993, 1.4613561604098364, 0.7991791502241293, 0.8352576632258206], "isController": false}, {"data": ["01_AddProduct-68", 1040, 0, 0.0, 4449.193269230767, 292, 10498, 4834.0, 5889.9, 6243.799999999998, 7079.209999999998, 5.561735261401558, 4.396682912905365, 2.6190124443826477], "isController": false}, {"data": ["01_Purchase-11", 267, 4, 1.4981273408239701, 4607.359550561794, 586, 7191, 5003.0, 6118.8, 6421.799999999999, 7147.839999999999, 1.454319656192297, 1.1076602083571634, 0.9817806632678072], "isController": false}, {"data": ["01_AddProduct-67", 1040, 0, 0.0, 149.17307692307702, 58, 522, 137.0, 219.89999999999998, 256.8499999999998, 349.0, 5.613156374980435, 8.116444068809741, 5.5947297723973035], "isController": false}, {"data": ["01_Purchase-12", 267, 0, 0.0, 11.16104868913857, 1, 29, 11.0, 18.0, 20.0, 25.639999999999986, 1.4614761456440348, 0.7992447671490814, 0.8310445739961246], "isController": false}, {"data": ["01_Purchase-10", 267, 0, 0.0, 8.134831460674166, 2, 40, 6.0, 16.0, 22.0, 30.95999999999998, 1.4922536943059623, 0.8306490290570298, 0.9461834179595806], "isController": false}, {"data": ["01_Purchase-7", 267, 0, 0.0, 8.340823970037452, 2, 69, 6.0, 17.200000000000017, 23.19999999999999, 45.91999999999979, 1.4920118690382391, 41.266367338770515, 0.5405628939581901], "isController": false}, {"data": ["01_GoToLogin-61", 2439, 0, 0.0, 138.0664206642067, 54, 450, 127.0, 208.0, 244.0, 316.0, 12.303579085428911, 17.78950704813731, 12.000967128660427], "isController": false}, {"data": ["01_Purchase-6", 267, 0, 0.0, 4359.554307116102, 376, 9626, 4792.0, 5917.6, 6227.6, 8780.479999999992, 1.4812595699354236, 1.1764725131343896, 0.6948117687321084], "isController": false}, {"data": ["01_Purchase-9", 267, 0, 0.0, 16.292134831460668, 3, 78, 13.0, 25.0, 36.19999999999999, 73.63999999999999, 1.491453468886158, 36.91638634998883, 0.5403605829655904], "isController": false}, {"data": ["01_AddProduct-69", 1040, 2, 0.19230769230769232, 4841.807692307706, 503, 70274, 5100.0, 6244.7, 6685.7, 7693.52999999997, 5.441180317576582, 2.9524186929395455, 3.7475965940303975], "isController": false}, {"data": ["01_Purchase-8", 267, 0, 0.0, 7.940074906367036, 2, 96, 5.0, 15.0, 23.599999999999994, 48.95999999999998, 1.4921286024846456, 16.64073109411587, 0.5406051870330113], "isController": false}, {"data": ["01_PurchaseAddToCart", 267, 4, 1.4981273408239701, 9428.51310861423, 3025, 17106, 9976.0, 12020.000000000002, 12631.2, 13310.96, 1.412123103285963, 14.834507940217478, 12.043084629542461], "isController": true}, {"data": ["01_Purchase-5", 267, 0, 0.0, 9.273408239700373, 3, 159, 6.0, 17.0, 24.599999999999994, 75.2799999999998, 1.5146014385877333, 0.8430886914013751, 0.7484925780275011], "isController": false}, {"data": ["01_Purchase-4", 267, 0, 0.0, 131.50561797752806, 64, 384, 122.0, 190.20000000000002, 215.39999999999995, 293.4799999999999, 1.5062279989168696, 2.1779122082740994, 1.469190418316748], "isController": false}, {"data": ["UC03_SearchProduct", 1040, 15, 1.4423076923076923, 14346.802884615397, 5016, 78886, 14737.0, 17839.7, 18571.899999999998, 19900.869999999984, 5.242860383636226, 524.7466151018955, 27.235186713886016], "isController": true}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["401", 6, 31.57894736842105, 0.028366111951588502], "isController": false}, {"data": ["500", 13, 68.42105263157895, 0.06145990922844175], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 21152, 19, "500", 13, "401", 6, "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["01_AddProduct-76", 1040, 13, "500", 9, "401", 4, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["01_Purchase-11", 267, 4, "500", 2, "401", 2, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["01_AddProduct-69", 1040, 2, "500", 2, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
