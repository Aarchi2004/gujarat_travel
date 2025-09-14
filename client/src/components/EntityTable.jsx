import React from "react";

const EntityTable = ({ data }) => {
    return (
        <div>
            <h2>Entity Table Placeholder</h2>
            {data && data.length > 0 ? (
                <ul>
                    {data.map((item, index) => (
                        <li key={index}>{item.name || "Package Name"}</li>
                    ))}
                </ul>
            ) : (
                <p>No data available</p>
            )}
        </div>
    );
};

export default EntityTable;
