const dataElement = document.getElementById('tradeData');
console.log(dataElement);
const tradeAreas = JSON.parse(dataElement.textContent);
console.log(tradeAreas);
const jobTable = new DataTable('#job-table', {

        language: {
            // Displays in the table when no data populates the table.
            emptyTable: 'No trade jobs/internships available at the moment.',
            // Displays this message when the filter returns null results.
            zeroRecords: 'No jobs/internships fitting this category are available at the moment.'
            
        },
        // Mobile view allows user to tap any part of the row to show hidden columns.
        responsive: {
            details: {
                type: 'column',
                target: 'tr'
            }
        },
        columns: [
            {name: 'apply'},
            {name: 'job_title'},
            {name: 'trade_area'},
            {name: 'company_name'},
            {name: 'job_location'},
            {name: 'position_type'},
            {name: 'position_status'},
            {name: 'end_date'}
        ],
        // Table does not change the order that the data is sent in.
        order: [],

    // Filter buttons      
        buttons: [
                {
                    extend: 'collection',
                    text: 'Filter by Trade Area',

                    buttons: [
                        {
                            text: 'All Trades',
                            action: function (e, dt) {
                                dt.column(2).search('').draw();
                            }
                        },
                        // loops through trades object and extracts the name of the trade.
                        ...tradeAreas.map(function (trades) {
                            const area = trades.TradeName;
                            console.log(area);
                            // Creates a new filter button based of the extracted trade.
                            return {
                                text: area,
                                action: function (e, dt) {
                                dt.column(2).search('^' + area + '$',true, false).draw();
                                }
                            };
                        }),
                    ]
                },
                // Excel button
                {
                    extend: 'excelHtml5',
                    exportOptions: {
                        stripHtml: false,
                        format: {
                        body: function (data, row, column) {
                            // Match <a> tag and href
                            const hrefMatch = data.match(/href=['"]([^'\"]*)['"]/);
                            const textMatch = data.match(/<a[^>]*>([^<]*)<\/a>/);
                            if (hrefMatch && textMatch) {
                                return `"${hrefMatch[1]}", "${textMatch[1]}"`;
                            }
                            return data;
                        }
                        }
                    }
                },                  
            ],
    // The layout for the filter and excel button.
    layout: {
        topStart: 'buttons',
    }
});

const adminTable = new DataTable('#admin-table', {

        language: {
            // Displays in the table when no data populates the table.
            emptyTable: 'No trade jobs/internships available at the moment.',
            // Displays this message when the filter returns null results.
            zeroRecords: 'No jobs/internships fitting this category are available at the moment.'
            
        },
        // Mobile view allows user to tap any part of the row to show hidden columns.
        responsive: {
            details: {
                type: 'column',
                target: 'tr'
            }
        },
        columns: [
            {name: 'apply'},
            {name: 'job_title'},
            {name: 'trade_area'},
            {name: 'company_name'},
            {name: 'job_location'},
            {name: 'position_type'},
            {name: 'position_status'},
            {name: 'post_date'},
            {name: 'end_date'}
        ],
        // Table does not change the order that the data is sent in.
        order: [],

    // Filter buttons
    buttons: [
        {
            // Dropdown menu button
            extend: 'collection',
            text: 'Filter',
            autoClose: true,
            // Buttons contained in dropdown
            // These buttons search for the trade type and only shows table data that contains that type.
            buttons: [ 
                {
                    text: 'Carpentry',
                    action: function() {
                        adminTable.column(2).search('Carpentry').draw(); 
                    }
                },

                {
                    text: 'Welding',
                    action: function() {
                        adminTable.column(2).search('Welding').draw(); 
                    }
                },

                {
                    text: 'Manufacturing',
                    action: function() {
                        adminTable.column(2).search('Manufacturing').draw(); 
                    }
                },

                {
                    text: 'Automotive',
                    action: function() {
                        adminTable.column(2).search('Automotive').draw(); 
                    }
                },

                {
                    text: 'Mechatronics',
                    action: function() {
                        adminTable.column(2).search('Mechatronics').draw(); 
                    }
                },

                {
                    text: 'All Trades',
                    action: function() {
                        adminTable.column(2).search('').draw(); 
                    }
                }
                

            ]
        },
        {
            extend: 'excelHtml5',
            exportOptions: {
                stripHtml: false,
                format: {
                body: function (data, row, column) {
                    // Match <a> tag and href
                    const hrefMatch = data.match(/href=['"]([^'\"]*)['"]/);
                    const textMatch = data.match(/<a[^>]*>([^<]*)<\/a>/);
                    if (hrefMatch && textMatch) {
                        return `"${hrefMatch[1]}", "${textMatch[1]}"`;
                    }
                    return data;
                }
                }
            }
        },               
    ],
    // The layout for the filter and excel button.
    layout: {
        topStart: 'buttons',
    }
});