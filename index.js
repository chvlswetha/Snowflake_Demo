const   snowflake = require('snowflake-sdk');

const connection = snowflake.createConnection({
   account: '<<account_name>>',
    username: '<<username>>',
   password: '<<password  >>',
    warehouse: 'DEMO_WAREHOUSE',
    database: 'DEMO_DB',
    schema: 'DEMO_SCHEMA'
});

function closeConnection() {
    if (connection) {
        connection.destroy((err, conn) => {
            if (err) {
                console.error('Unable to disconnect from Snowflake: ' + err.message);
            } else {
                console.log('Disconnected from Snowflake.');
            }
        });
    }
}

connection.connect((err, conn) => {
    if (err) {
        console.error('Unable to connect to snowflake: ' + err.message);
        return;
    }
    console.log('Successfully connected to Snowflake.');
    // You can now execute queries using the connection object
 
    //Innserting data into the table

    const insertQuery = `INSERT INTO demo_schema.demo_table (id, name, created_at) 
    VALUES (5, 'Aasrith', CURRENT_TIMESTAMP),
              (6, 'Shloka', CURRENT_TIMESTAMP)`;
    
              connection.execute({
        sqlText: insertQuery,
        complete: (err, stmt) => {
            if(err) {
                console.error('Failed to execute statement due to the following error: ' + err.message);
                closeConnection();
                return;
            }
                console.log(`Inserted ${stmt.getNumUpdatedRows()} rows into the table.`);

                //Retrieve data from the table

                const selectQuery = 'SELECT * FROM demo_schema.demo_table';
                connection.execute({
                    sqlText: selectQuery,
                    complete: (err, stmt, rows) => {
                        if (err) {
                            console.error('Failed to execute statement due to the following error: ' + err.message);
                            closeConnection();
                            return;
                        } else {
                            console.log('Query Results:', rows);
                        }
                    }
                });

            }
        });

    });     