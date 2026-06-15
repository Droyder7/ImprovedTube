/*--------------------------------------------------------------
>>> PLAYLIST FILTER
--------------------------------------------------------------*/

extension.skeleton.main.layers.section.playlistFilter = {
  component: 'button',
  variant: 'playlist-filter',
  category: true,
  on: {
    click: {
      playlist_videos_section: {
        component: 'section',
        variant: 'card',
        class: 'playlist-videos-container',

        load_videos_button: {
          component: 'button',
          text: 'loadVideos',
          class: 'load-videos-btn',
          on: {
            click: function () {
              // Hide the button and show loading state
              this.rendered.style.display = 'none';

              // Get reference to video list element
              const videoListComponent = this.parentSkeleton.video_list;
              if (videoListComponent && videoListComponent.rendered) {
                videoListComponent.rendered.innerHTML =
                  '<div class="loading-state">Loading videos...</div>';

                // Call fetch function with proper context
                videoListComponent.fetchPlaylistVideos.call(videoListComponent);
              }
            },
          },
        },
        title: {
          component: 'div',
          class: 'playlist-videos-title',
          text: 'playlistVideos',
          on: {
            render: function () {
              // Hide title initially until videos are loaded
              if (this.rendered) {
                this.rendered.style.display = 'none';
              }
            },
          },
        },
        video_list: {
          component: 'div',
          class: 'playlist-video-list',
          on: {
            render: function () {
              // Show initial message
              if (this.rendered) {
                this.rendered.innerHTML = `
                  <div class="initial-placeholder">
                    <div class="placeholder-icon">🎵</div>
                    <div class="placeholder-text">Ready to load playlist videos</div>
                    <div class="placeholder-subtext">Click "Load Videos" to fetch the first 10 videos from the current YouTube playlist</div>
                  </div>
                `;
              }
            },
          },
          fetchPlaylistVideos: function () {
            const self = this;
            // Get current tab to check if it's a YouTube playlist
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
              if (
                tabs[0] &&
                tabs[0].url &&
                tabs[0].url.includes('youtube.com')
              ) {
                chrome.runtime.sendMessage(
                  { action: 'getPlaylistVideos' },
                  (response) => {
                    if (
                      response &&
                      response.videos &&
                      response.videos.length > 0
                    ) {
                      self.renderVideos(response.videos);
                    } else {
                      self.renderPlaceholder();
                    }
                  }
                );
              } else {
                self.renderPlaceholder();
              }
            });
          },
          renderVideos: function (videos) {
            if (!this.rendered) return;

            this.rendered.innerHTML = '';
            videos.forEach((video, index) => {
              const videoElement = document.createElement('div');
              videoElement.className = 'playlist-video-item';
              videoElement.innerHTML = `
                <div class="video-thumbnail">
                  <img src="${video.thumbnail}" alt="${
                video.title
              }" loading="lazy">
                  <span class="video-index">${index + 1}</span>
                </div>
                <div class="video-info">
                  <div class="video-title">${video.title}</div>
                  <div class="video-duration">${video.duration || ''}</div>
                </div>
              `;
              this.rendered.appendChild(videoElement);
            });

            // Show the title after videos are loaded
            const titleElement = this.parentSkeleton.title.rendered;
            if (titleElement) {
              titleElement.style.display = 'block';
            }
          },
          renderPlaceholder: function () {
            if (!this.rendered) return;

            this.rendered.innerHTML = `
              <div class="playlist-placeholder">
                <div class="placeholder-icon">❌</div>
                <div class="placeholder-text">No playlist detected or unable to load videos</div>
                <div class="placeholder-subtext">Make sure you're on a YouTube playlist page and try again</div>
              </div>
            `;

            // Show the load button again
            const loadButton = this.parentSkeleton.load_videos_button.rendered;
            if (loadButton) {
              loadButton.style.display = 'block';
              loadButton.textContent = 'Try Again';
            }
          },
        },
      },
      section2: {
        component: 'section',
        variant: 'card',

        filter_by_duration: {
          component: 'switch',
          text: 'filterByDuration',
          value: false,
        },
        min_duration: {
          component: 'slider',
          text: 'minimumDuration',
          value: 0,
          max: 3600,
          step: 60,
          storage: 'playlist_filter_min_duration',
          parentStorage: 'playlistFilter',
        },
        max_duration: {
          component: 'slider',
          text: 'maximumDuration',
          value: 3600,
          max: 7200,
          step: 60,
          storage: 'playlist_filter_max_duration',
          parentStorage: 'playlistFilter',
        },
      },
      section3: {
        component: 'section',
        variant: 'card',

        filter_by_views: {
          component: 'switch',
          text: 'filterByViews',
          value: false,
        },
        min_views: {
          component: 'slider',
          text: 'minimumViews',
          value: 0,
          max: 10000000,
          step: 100000,
          storage: 'playlist_filter_min_views',
          parentStorage: 'playlistFilter',
        },
        max_views: {
          component: 'slider',
          text: 'maximumViews',
          value: 10000000,
          max: 100000000,
          step: 1000000,
          storage: 'playlist_filter_max_views',
          parentStorage: 'playlistFilter',
        },
      },
      section4: {
        component: 'section',
        variant: 'card',

        filter_by_date: {
          component: 'switch',
          text: 'filterByUploadDate',
          value: false,
        },
        date_range: {
          component: 'select',
          text: 'dateRange',
          value: 'last_month',
          options: [
            {
              text: 'lastHour',
              value: 'last_hour',
            },
            {
              text: 'today',
              value: 'today',
            },
            {
              text: 'thisWeek',
              value: 'this_week',
            },
            {
              text: 'thisMonth',
              value: 'this_month',
            },
            {
              text: 'thisYear',
              value: 'this_year',
            },
          ],
        },
      },
      section5: {
        component: 'section',
        variant: 'card',

        filter_by_keywords: {
          component: 'switch',
          text: 'filterByKeywords',
          value: false,
        },
        include_keywords: {
          component: 'textarea',
          text: 'includeKeywords',
          placeholder: 'Enter keywords to include (one per line)',
          storage: 'playlist_filter_include_keywords',
          parentStorage: 'playlistFilter',
        },
        exclude_keywords: {
          component: 'textarea',
          text: 'excludeKeywords',
          placeholder: 'Enter keywords to exclude (one per line)',
          storage: 'playlist_filter_exclude_keywords',
          parentStorage: 'playlistFilter',
        },
      },
      section6: {
        component: 'section',
        variant: 'card',

        hide_watched_videos: {
          component: 'switch',
          text: 'hideWatchedVideos',
          value: false,
        },
        hide_videos_from_subscriptions: {
          component: 'switch',
          text: 'hideVideosFromSubscriptions',
          value: false,
        },
      },
      section7: {
        component: 'section',
        variant: 'card',

        filter_actions: {
          component: 'div',
          class: 'filter-actions',

          apply_filters: {
            component: 'button',
            text: 'applyFilters',
            class: 'apply-filters-btn',
            on: {
              click: function () {
                // Apply filtering logic here
                console.log('Applying playlist filters...');
              },
            },
          },
          reset_filters: {
            component: 'button',
            text: 'resetFilters',
            class: 'reset-filters-btn',
            on: {
              click: function () {
                // Reset all filters to default
                console.log('Resetting playlist filters...');
              },
            },
          },
        },
      },
    },
  },

  icon: {
    component: 'span',

    svg: {
      component: 'svg',
      attr: {
        viewBox: '0 0 24 24',
        fill: 'transparent',
        stroke: 'currentColor',
        'stroke-linecap': 'round',
        'stroke-width': '1.75',
      },

      path: {
        component: 'path',
        attr: {
          d: 'M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2.586a1 1 0 0 1-.293.707l-6.414 6.414a1 1 0 0 0-.293.707V17l-4 2v-6.586a1 1 0 0 0-.293-.707L3.293 7.293A1 1 0 0 1 3 6.586V4z',
        },
      },
    },
  },
  label: {
    component: 'span',
    text: 'playlistFilter',
  },
};
