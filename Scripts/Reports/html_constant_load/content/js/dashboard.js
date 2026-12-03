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

    var data = {"OkPercent": 99.96473906911143, "KoPercent": 0.03526093088857546};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7790192953304622, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.999723909442297, 500, 1500, "01_GoToLogin"], "isController": true}, {"data": [0.08466453674121406, 500, 1500, "01_PurchaseLogin"], "isController": true}, {"data": [1.0, 500, 1500, "01_GoToLogin-60"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-3"], "isController": false}, {"data": [0.020134228187919462, 500, 1500, "01_Purchase-29"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-26"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-27"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase_Get_images"], "isController": true}, {"data": [1.0, 500, 1500, "01_Purchase-20"], "isController": false}, {"data": [0.06133177570093458, 500, 1500, "01_AddProduct-76"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-21"], "isController": false}, {"data": [0.001597444089456869, 500, 1500, "UC04_Purchase"], "isController": true}, {"data": [0.0, 500, 1500, "01_AddProduct"], "isController": true}, {"data": [0.020134228187919462, 500, 1500, "01_PurchasePaySafe"], "isController": true}, {"data": [1.0, 500, 1500, "01_AddProduct-71"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-19"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-70"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-17"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-18"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-75"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-15"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-74"], "isController": false}, {"data": [0.08223684210526316, 500, 1500, "01_Purchase-16"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-73"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-13"], "isController": false}, {"data": [1.0, 500, 1500, "01_AddProduct-72"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-14"], "isController": false}, {"data": [0.09271899886234357, 500, 1500, "01_AddProduct-68"], "isController": false}, {"data": [0.06774193548387097, 500, 1500, "01_Purchase-11"], "isController": false}, {"data": [0.9994311717861206, 500, 1500, "01_AddProduct-67"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-12"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-10"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-7"], "isController": false}, {"data": [0.9998619165976249, 500, 1500, "01_GoToLogin-61"], "isController": false}, {"data": [0.09424920127795527, 500, 1500, "01_Purchase-6"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-9"], "isController": false}, {"data": [0.06293302540415704, 500, 1500, "01_AddProduct-69"], "isController": false}, {"data": [1.0, 500, 1500, "01_Purchase-8"], "isController": false}, {"data": [0.0032258064516129032, 500, 1500, "01_PurchaseAddToCart"], "isController": true}, {"data": [1.0, 500, 1500, "01_Purchase-5"], "isController": false}, {"data": [0.9984025559105432, 500, 1500, "01_Purchase-4"], "isController": false}, {"data": [0.0, 500, 1500, "UC03_SearchProduct"], "isController": true}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 22688, 8, 0.03526093088857546, 520.1114245416084, 0, 12361, 12.0, 2671.9000000000015, 3178.9500000000007, 4570.880000000019, 124.93529664423616, 673.0920113984597, 82.40095503701858], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["01_GoToLogin", 3622, 0, 0.0, 162.43208172280538, 3, 742, 150.0, 241.0, 284.0, 388.53999999999996, 20.118086837705583, 40.0833133866233, 29.87333528142826], "isController": true}, {"data": ["01_PurchaseLogin", 313, 0, 0.0, 2596.5175718849837, 367, 6567, 2697.0, 3681.800000000001, 4112.300000000001, 5002.780000000002, 1.7282887180846365, 5.777563409698295, 4.2401342512451405], "isController": true}, {"data": ["01_GoToLogin-60", 3622, 0, 0.0, 4.808393152954155, 0, 93, 3.0, 10.0, 15.0, 29.0, 20.130386212186053, 11.008804959789249, 10.261778908946406], "isController": false}, {"data": ["01_AddProduct-3", 313, 0, 0.0, 4.0287539936102235, 1, 25, 3.0, 9.0, 11.300000000000011, 21.58000000000004, 1.7494243108497844, 0.9567164199959758, 0.8917963772105346], "isController": false}, {"data": ["01_Purchase-29", 298, 0, 0.0, 3523.298657718122, 702, 7719, 3353.0, 5039.600000000001, 5815.200000000001, 7099.5799999999945, 1.668476982856119, 0.9937693250086783, 3.195329821646529], "isController": false}, {"data": ["01_Purchase-26", 298, 0, 0.0, 3.8422818791946316, 0, 109, 2.0, 7.0, 10.050000000000011, 18.089999999999918, 1.685606167734783, 0.9218158729799594, 0.9666472345877336], "isController": false}, {"data": ["01_Purchase-27", 298, 0, 0.0, 7.181208053691276, 2, 40, 6.0, 12.100000000000023, 19.05000000000001, 31.059999999999945, 1.685577564849486, 0.9382609491837958, 1.0439962081575167], "isController": false}, {"data": ["01_Purchase_Get_images", 310, 0, 0.0, 23.283870967741944, 5, 95, 18.0, 44.0, 55.44999999999999, 85.88999999999999, 1.7409764069616593, 110.66081286750045, 1.8922917392073502], "isController": true}, {"data": ["01_Purchase-20", 298, 0, 0.0, 42.6510067114094, 17, 150, 38.0, 64.10000000000002, 81.05000000000001, 130.0, 1.684786603119682, 1.494782126138503, 1.8566707019567268], "isController": false}, {"data": ["01_AddProduct-76", 856, 6, 0.7009345794392523, 2716.8084112149522, 360, 7007, 2751.5, 3819.8, 4303.5, 5080.479999999998, 4.75811965336876, 3.6637419279417243, 3.2123213620673363], "isController": false}, {"data": ["01_Purchase-21", 298, 0, 0.0, 6.1510067114093925, 1, 62, 5.0, 11.0, 16.0, 29.11999999999989, 1.685568030770101, 2.146465539183801, 0.6341207330524053], "isController": false}, {"data": ["UC04_Purchase", 313, 2, 0.6389776357827476, 11246.581469648561, 1281, 19227, 11131.0, 14996.4, 16066.700000000003, 17400.74, 1.7232551353553593, 134.5458093208558, 25.38220529171461], "isController": true}, {"data": ["01_AddProduct", 879, 6, 0.6825938566552902, 8011.813424345852, 1624, 16687, 8048.0, 10716.0, 11264.0, 13251.400000000005, 4.839642119752237, 472.03506753269096, 24.71524432209222], "isController": true}, {"data": ["01_PurchasePaySafe", 298, 0, 0.0, 3534.328859060401, 707, 7726, 3369.5, 5051.4000000000015, 5828.950000000001, 7113.489999999995, 1.6683835714605635, 2.8348010274135573, 5.185268257043042], "isController": true}, {"data": ["01_AddProduct-71", 856, 0, 0.0, 8.404205607476623, 2, 68, 7.0, 15.0, 20.0, 31.42999999999995, 4.806018752456347, 83.29337382797148, 1.7412431222278366], "isController": false}, {"data": ["01_Purchase-19", 298, 0, 0.0, 3.85234899328859, 1, 47, 3.0, 7.0, 10.0, 24.20999999999981, 1.685072407222062, 0.9215239726995651, 0.9811513448065277], "isController": false}, {"data": ["01_AddProduct-70", 856, 0, 0.0, 7.142523364485981, 2, 75, 5.0, 14.0, 20.0, 32.42999999999995, 4.80612668860117, 132.9288281978148, 1.7412822279990567], "isController": false}, {"data": ["01_Purchase-17", 298, 0, 0.0, 7.271812080536913, 3, 30, 6.0, 14.0, 20.0, 28.0, 1.683796565733045, 0.9372695727224957, 1.0050734612755041], "isController": false}, {"data": ["01_Purchase-18", 298, 0, 0.0, 82.54026845637588, 39, 295, 75.0, 123.0, 142.35000000000008, 197.0, 1.6836063073089982, 0.9568934285682001, 1.4140379591781966], "isController": false}, {"data": ["01_AddProduct-75", 856, 0, 0.0, 6.775700934579446, 2, 75, 5.0, 12.0, 16.0, 26.42999999999995, 4.80701734681844, 2.675781140318858, 2.774362550751658], "isController": false}, {"data": ["01_Purchase-15", 304, 0, 0.0, 35.04605263157895, 13, 113, 31.0, 54.5, 70.0, 112.74999999999994, 1.7096612733602154, 2.9127993664692684, 1.8105397243171197], "isController": false}, {"data": ["01_AddProduct-74", 856, 0, 0.0, 6.503504672897201, 1, 63, 5.0, 13.0, 16.0, 30.0, 4.806990352325438, 72.5367333243483, 1.6195426480002695], "isController": false}, {"data": ["01_Purchase-16", 304, 0, 0.0, 2490.851973684211, 392, 7095, 2586.0, 3497.5, 3916.5, 4720.549999999999, 1.690946206773797, 1.3325348792419667, 0.8028865675460699], "isController": false}, {"data": ["01_AddProduct-73", 856, 0, 0.0, 6.981308411214951, 1, 52, 5.0, 14.0, 19.0, 31.42999999999995, 4.806720424069541, 118.97571862154938, 1.7414973411423822], "isController": false}, {"data": ["01_Purchase-13", 304, 0, 0.0, 35.167763157894704, 14, 125, 32.0, 52.0, 60.75, 109.99999999999977, 1.7094017094017093, 3.027541434716599, 1.7902327935222673], "isController": false}, {"data": ["01_AddProduct-72", 856, 0, 0.0, 6.556074766355137, 1, 60, 5.0, 13.0, 18.0, 29.0, 4.806342575435996, 53.60198458152253, 1.7413604448112836], "isController": false}, {"data": ["01_Purchase-14", 304, 0, 0.0, 3.243421052631582, 0, 31, 2.0, 7.0, 9.75, 18.899999999999977, 1.7098055096232805, 0.9350498880752315, 0.9771447091643325], "isController": false}, {"data": ["01_AddProduct-68", 879, 0, 0.0, 2490.646188850965, 178, 8884, 2572.0, 3542.0, 3979.0, 4993.600000000001, 4.8579102695891505, 3.839012898470228, 2.2957168681815165], "isController": false}, {"data": ["01_Purchase-11", 310, 2, 0.6451612903225806, 2649.1806451612906, 500, 5685, 2732.5, 3761.7000000000007, 4168.5, 4754.01, 1.7176323269485432, 1.317773105271469, 1.1594451077952803], "isController": false}, {"data": ["01_AddProduct-67", 879, 0, 0.0, 143.49032992036396, 55, 520, 128.0, 221.0, 263.0, 379.4000000000003, 4.892792732616392, 7.0753924166583175, 4.876849365370272], "isController": false}, {"data": ["01_Purchase-12", 304, 0, 0.0, 4.815789473684207, 1, 76, 3.0, 9.5, 15.75, 29.64999999999992, 1.7096324290277591, 0.9349552346245557, 0.972037105772259], "isController": false}, {"data": ["01_Purchase-10", 310, 0, 0.0, 7.258064516129031, 2, 31, 6.0, 13.0, 16.899999999999977, 26.889999999999986, 1.7410741866094546, 0.9691526234056536, 1.1038577079039154], "isController": false}, {"data": ["01_Purchase-7", 310, 0, 0.0, 7.748387096774194, 2, 46, 5.0, 18.0, 21.0, 31.889999999999986, 1.7411230805522169, 48.15633582753895, 0.6308170535985083], "isController": false}, {"data": ["01_GoToLogin-61", 3621, 0, 0.0, 157.66721900027605, 52, 741, 146.0, 231.0, 273.89999999999964, 377.0, 20.118119641974143, 29.089313351450382, 19.623275960555485], "isController": false}, {"data": ["01_Purchase-6", 313, 0, 0.0, 2448.712460063898, 299, 6484, 2576.0, 3514.4000000000005, 3964.5, 4803.660000000001, 1.7342737936269594, 1.3761069068284952, 0.8177403517168201], "isController": false}, {"data": ["01_Purchase-9", 310, 0, 0.0, 8.693548387096781, 2, 44, 7.0, 16.0, 21.899999999999977, 37.889999999999986, 1.7410741866094546, 43.09498665410472, 0.6307993390938552], "isController": false}, {"data": ["01_AddProduct-69", 866, 0, 0.0, 2731.0346420323312, 419, 7952, 2766.0, 3835.2000000000003, 4323.65, 4959.740000000003, 4.796189632255206, 2.6042892598028358, 3.303632622120071], "isController": false}, {"data": ["01_Purchase-8", 310, 0, 0.0, 6.841935483870967, 1, 39, 5.0, 13.0, 19.0, 33.66999999999996, 1.7411035226455787, 19.4173849888794, 0.6308099676772556], "isController": false}, {"data": ["01_PurchaseAddToCart", 310, 2, 0.6451612903225806, 5312.806451612907, 1443, 10861, 5384.0, 7169.3, 7743.5, 9812.399999999992, 1.7175942599107958, 17.624197691290135, 14.290526004584867], "isController": true}, {"data": ["01_Purchase-5", 313, 0, 0.0, 7.281150159744414, 2, 36, 6.0, 13.0, 18.30000000000001, 25.720000000000027, 1.7543957984182412, 0.9765679737289038, 0.8713957465710811], "isController": false}, {"data": ["01_Purchase-4", 313, 0, 0.0, 136.48881789137388, 52, 604, 123.0, 197.20000000000005, 232.20000000000005, 344.58000000000004, 1.7488476044140242, 2.5287389562089677, 1.7058182881687387], "isController": false}, {"data": ["UC03_SearchProduct", 879, 6, 0.6825938566552902, 8011.813424345852, 1624, 16687, 8048.0, 10716.0, 11264.0, 13251.400000000005, 4.839642119752237, 472.03506753269096, 24.71524432209222], "isController": true}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["500", 8, 100.0, 0.03526093088857546], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 22688, 8, "500", 8, "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["01_AddProduct-76", 856, 6, "500", 6, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["01_Purchase-11", 310, 2, "500", 2, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
