import React, { Component } from "react";
import RadialMenu from "../../src/index";

const items = [
  { href: "http://www.facebook.com", image: "url(images/social/facebook.png)" },
  { href: "http://www.reddit.com", image: "url(images/social/reddit.png)" },
  { href: "http://www.flickr.com", image: "url(images/social/flickr.png)" },
  { href: "http://www.google.com", image: "url(images/social/googleplus.png)" },
  { href: "http://www.linkedin.com", image: "url(images/social/linkedin.png)" },
  { href: "http://www.twitter.com", image: "url(images/social/twitter.png)" },
  { href: "http://www.twitter.com", image: "url(images/social/twitter.png)" },
];

const center = {
  image: "url(images/social/share.png)",
};

export default class App extends Component {
  render() {
    return (
      <div id="container">
        <RadialMenu items={items} center={center} />
      </div>
    );
  }
}
