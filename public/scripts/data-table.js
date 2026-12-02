const jobTable = new DataTable('#job-table', {
            responsive: true,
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
            order: [],

            // Filter buttons
            buttons: [
                {
					extend: 'collection',
					text: 'Filter',
                    autoClose: true,
					buttons: [ 
                        {
                            text: 'Carpentry',
                            action: function() {
                               jobTable.column(2).search('Carpentry').draw(); 
                            }
                        },

                        {
                            text: 'Welding',
                            action: function() {
                               jobTable.column(2).search('Welding').draw(); 
                            }
                        },

                        {
                            text: 'Manufacturing',
                            action: function() {
                               jobTable.column(2).search('Manufacturing').draw(); 
                            }
                        },

                        {
                            text: 'Automotive',
                            action: function() {
                               jobTable.column(2).search('Automotive').draw(); 
                            }
                        },

                        {
                            text: 'Mechatronics',
                            action: function() {
                               jobTable.column(2).search('Mechatronics').draw(); 
                            }
                        },

                        {
                            text: 'All Trades',
                            action: function() {
                               jobTable.column(2).search('').draw(); 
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
            
            layout: {
                topStart: 'buttons',
            }
        });