import React from "react";

export default function Timeline() {
  return (
    <article>
      <dl>
        <div className="cell">
          <div className="cell-content">
            <dt>Febuary 20 - Current</dt>
            <dd>
              <h1>Web developer</h1>
              <h1>Delight Solution Ltd.</h1>
              <h1>Bangkok, Thailand</h1>
            </dd>
          </div>
        </div>
        <div className="cell">
          <div className="cell-content">
            <dt>July 19 - November 19</dt>
            <dd>
              <h1 className="space-x-1">
                <span>Frontend Developer</span>
                <span className="text-sm">(Internship)</span>
              </h1>
              <h1>Mad Visual Studio.</h1>
              <h1>Bangkok, Thailand.</h1>
            </dd>
          </div>
        </div>
        <div className="cell">
          <div className="cell-content">
            <dt>December 18</dt>
            <dd>
              <h1>Trainer</h1>
              <h2 className="text-xs">Mobile Application using Ionic 3</h2>
              <h1>Igniter Camp.</h1>
              <h1>Pattani, Thailand</h1>
            </dd>
          </div>
        </div>
        <div className="cell">
          <div className="cell-content">
            <dt>March 18</dt>
            <dd>
              <h1>Trainer assistant</h1>
              <h2 className="text-xs">Mobile Application using Ionic 3</h2>
              <h1>Songkhla, Thailand</h1>
            </dd>
          </div>
        </div>
        <div className="cell">
          <div className="cell-content">
            <dt>2015</dt>
            <dd>
              <h1>Web Competition</h1>
              <h1>3th winnder</h1>
              <h1>Songkla,Thailand</h1>
            </dd>
          </div>
        </div>
        <div className="cell">
          <div className="cell-content">
            <dt>2014</dt>
            <dd>
              <h1>Web Competition</h1>
              <h1>1th winnder</h1>
              <h1>Yala,Thailand</h1>
            </dd>
          </div>
        </div>
      </dl>
    </article>
  );
}
