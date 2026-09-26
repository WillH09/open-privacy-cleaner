export async function GET() {
  const brokers = [
    {
      id: 'whitepages',
      name: 'Whitepages',
      type: 'automated',
      difficulty: 'Easy',
      optOutUrl: 'https://www.whitepages.com/suppression-requests'
    },
    {
      id: 'fastpeoplesearch',
      name: 'FastPeopleSearch',
      type: 'automated',
      difficulty: 'Easy',
      optOutUrl: 'https://www.fastpeoplesearch.com/removal'
    },
    {
      id: 'cyberbackgroundchecks',
      name: 'CyberBackgroundChecks',
      type: 'automated',
      difficulty: 'Easy',
      optOutUrl: 'https://www.cyberbackgroundchecks.com/removal'
    }
  ];

  return Response.json(brokers);
}
