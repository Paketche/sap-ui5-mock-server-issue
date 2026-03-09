sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'project1/test/integration/FirstJourney',
		'project1/test/integration/pages/ParentList',
		'project1/test/integration/pages/ParentObjectPage',
		'project1/test/integration/pages/ChildObjectPage'
    ],
    function(JourneyRunner, opaJourney, ParentList, ParentObjectPage, ChildObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('project1') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheParentList: ParentList,
					onTheParentObjectPage: ParentObjectPage,
					onTheChildObjectPage: ChildObjectPage
                }
            },
            opaJourney.run
        );
    }
);