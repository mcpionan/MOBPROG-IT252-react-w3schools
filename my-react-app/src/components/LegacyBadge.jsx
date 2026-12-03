import React, { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      program: 'BSIT',
      year: 'Second Year',
      school: 'Asia Pacific College (APC)',
    };
  }

  render() {
    const { program, year, school } = this.state;

    return (
      <div className="legacy-badge" title="Student Status">
        <p>
          {program} • {year} • {school}
        </p>
      </div>
    );
  }
}

export default LegacyBadge;